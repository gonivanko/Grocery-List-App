import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import * as React from 'react';
import { useEffect } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, useWindowDimensions, View } from 'react-native';
import GroceryItemRow from '@/components/grocery-item-row';
import { createGroceryItem, getGroceryItems } from '@/api/grocery-items';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export default function Screen() {
    const { width } = useWindowDimensions();
    const [columnsNumber, setColumnsNumber] = React.useState(1);

    const queryClient = useQueryClient();

    const getNumColumns = (windowWidth: number) => {
        if (windowWidth < 768) return 1;
        else return Math.floor(windowWidth / 384);
    };

    const itemsQuery = useQuery({
        queryKey: ['grocery-items'],
        queryFn: getGroceryItems,
    });

    const addItemMutation = useMutation({
        mutationFn: createGroceryItem,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['grocery-items'] });
        },
        onError: (err) => {
            console.log(err.message);
        },
    });

    function handleAddItem() {
        addItemMutation.mutate();
    }

    useEffect(() => {
        setColumnsNumber(getNumColumns(width));
    }, [width]);

    if (itemsQuery.isPending) {
        return (
            <View className={'gap-4 p-4'}>
                <Text variant={'h1'}>Items are loading...</Text>
            </View>
        );
    }

    if (itemsQuery.isError) {
        return (
            <View className={'gap-4 p-4'}>
                <Text variant={'h1'}>Error</Text>
                <Text variant={'code'}>{itemsQuery.error.message}</Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <FlatList
                className={'flex-1'}
                scrollEnabled={true}
                keyboardShouldPersistTaps="handled"
                data={itemsQuery.data}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ flexGrow: 1 }}
                contentContainerClassName={'items-stretch gap-8 px-4 pt-4 pb-12'}
                numColumns={columnsNumber}
                key={columnsNumber}
                renderItem={({ item }) => <GroceryItemRow item={item} />}
                ListFooterComponent={() => (
                    <Button onPress={handleAddItem}>
                        <Text>Add Item</Text>
                    </Button>
                )}
                columnWrapperStyle={columnsNumber === 1 ? undefined : { gap: 30, flex: 1 }}
            />
        </KeyboardAvoidingView>
    );
}
