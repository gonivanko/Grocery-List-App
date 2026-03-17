import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Stack } from 'expo-router';
import { MoonStarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { useEffect } from 'react';
import { FlatList, useWindowDimensions } from 'react-native';
import GroceryItemRow from '@/components/grocery-item-row';
import { createGroceryItem, getGroceryItems } from '@/api/grocery-items';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const SCREEN_OPTIONS = {
    // headerShown: false,
    title: 'Grocery List App',
    headerTransparent: false,
    headerRight: () => <ThemeToggle />,
};

export default function Screen() {
    const { width } = useWindowDimensions();
    const [columnsNumber, setColumnsNumber] = React.useState(1);

    const queryClient = useQueryClient();

    const getNumColumns = (windowWidth: number) => {
        console.log(windowWidth);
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
            console.log(data);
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

    return (
        <>
            <Stack.Screen options={SCREEN_OPTIONS} />

            <FlatList
                data={itemsQuery.data}
                keyExtractor={(item) => item.id}
                contentContainerClassName={'flex-1 items-stretch justify-start gap-8 p-4'}
                numColumns={columnsNumber}
                key={columnsNumber}
                renderItem={({ item }) => (
                    <GroceryItemRow
                        item={item}
                        // className={cn(columnsNumber > 1 ? 'flex-1' : '')}
                    />
                )}
                ListFooterComponent={() => (
                    <Button onPress={handleAddItem}>
                        <Text>Add Item</Text>
                    </Button>
                )}
                columnWrapperStyle={columnsNumber === 1 ? undefined : { gap: 30, flex: 1 }}
                // columnWrapperStyle={{gap: 24, flex: 1}}
            />
        </>
    );
}

const THEME_ICONS = {
    light: SunIcon,
    dark: MoonStarIcon,
};

function ThemeToggle() {
    const { colorScheme, toggleColorScheme } = useColorScheme();

    return (
        <Button
            onPressIn={toggleColorScheme}
            size="icon"
            variant="ghost"
            className="ios:size-9 rounded-full web:mx-4">
            <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
        </Button>
    );
}
