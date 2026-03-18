import { Pressable, View } from 'react-native';
import React from 'react';

import { deleteGroceryItem, GroceryItem, updateGroceryItem } from '@/api/grocery-items';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Minus, Plus, Square, SquareCheckBig, Trash2 } from 'lucide-react-native';
import { Input } from '@/components/ui/input';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { Text } from '@/components/ui/text';

const GroceryItemRow = ({
    item,
    className,
}: {
    item: GroceryItem;
    className?: string | undefined;
}) => {
    const { id, name, amount, isBought } = item;

    const [isEditing, setEditing] = React.useState<boolean>(name === '');
    const [newName, setNewName] = React.useState(name);

    const maxAmount = 999;
    const minAmount = 1;

    const queryClient = useQueryClient();

    const updateItemMutation = useMutation({
        mutationFn: updateGroceryItem,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['grocery-items'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deleteGroceryItem,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['grocery-items'] });
        },
    });

    const handleAmountChange = (newAmount: number) => {
        const updatedItem: GroceryItem = {
            id: id,
            name: name,
            amount: newAmount,
            isBought: isBought,
        };
        if (newAmount === minAmount - 1) {
            deleteMutation.mutate(item.id);
        } else if (newAmount >= minAmount && newAmount <= maxAmount) {
            updateItemMutation.mutate(updatedItem);
        }
    };

    const handleIsBoughtToggle = () => {
        const updatedItem: GroceryItem = {
            id: id,
            name: name,
            amount: amount,
            isBought: !isBought,
        };
        updateItemMutation.mutate(updatedItem);
    };

    const handleNameChange = () => {
        const updatedItem: GroceryItem = {
            id: id,
            name: newName,
            amount: amount,
            isBought: isBought,
        };
        updateItemMutation.mutate(updatedItem);
    };

    return (
        <View className={cn('flex-row items-center gap-6', className ? className : '')}>
            <Pressable
                className={'w-28 flex-1'}
                onPress={() => setEditing(true)}
                onBlur={() => {
                    if (newName !== '') setEditing(false);
                }}>
                {isEditing ? (
                    <Input
                        placeholder={'Item name...'}
                        value={newName}
                        onChangeText={(text: string) => setNewName(text)}
                        onBlur={() => {
                            if (newName !== '') {
                                handleNameChange();
                                setEditing(false);
                            }
                        }}
                        onSubmitEditing={() => {
                            handleNameChange();
                        }}
                    />
                ) : (
                    <Text
                        variant={isBought ? 'muted' : 'default'}
                        className={isBought ? 'line-through' : ''}>
                        {name}
                    </Text>
                )}
            </Pressable>
            <View className={'flex-row gap-2'}>
                <Button
                    onPress={() => {
                        handleAmountChange(amount - 1);
                    }}
                    disabled={isBought}
                    variant={amount === minAmount ? 'destructive' : 'default'}
                    size={'icon'}>
                    <Icon
                        as={amount === minAmount ? Trash2 : Minus}
                        className={cn('size-5', isBought ? 'text-muted' : 'text-secondary')}
                    />
                </Button>
                <Input
                    value={amount.toString()}
                    onChangeText={(text) => {
                        handleAmountChange(Number(text));
                    }}
                    inputMode={'numeric'}
                    maxLength={3}
                    className={'w-14'}
                    editable={!isBought}
                />
                <Button
                    onPress={() => {
                        handleAmountChange(amount + 1);
                    }}
                    disabled={isBought}
                    size={'icon'}>
                    <Icon
                        as={Plus}
                        className={cn('size-5', isBought ? 'text-muted' : 'text-secondary')}
                    />
                </Button>
            </View>
            <Button variant={'outline'} onPress={handleIsBoughtToggle} size={'icon'}>
                <Icon as={isBought ? SquareCheckBig : Square} className={'size-5'} />
            </Button>
        </View>
    );
};
export default GroceryItemRow;
