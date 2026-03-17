const API_URL = process.env.EXPO_PUBLIC_API_URL;

export interface GroceryItem {
    id: string;
    name: string;
    amount: number;
    isBought: boolean;
}

export async function getGroceryItems(): Promise<GroceryItem[]> {
    const response = await fetch(`${API_URL}/grocery-items`);
    return await response.json();
}

export async function createGroceryItem(): Promise<GroceryItem> {
    const response = await fetch(`${API_URL}/grocery-items`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: "",
            amount: 1,
            isBought: false,
        }),
    })
    return await response.json();
}

export async function updateGroceryItem(groceryItem: GroceryItem) {
    const response = await fetch(`${API_URL}/grocery-items/${groceryItem.id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(groceryItem),
    });

    return await response.json();
}

export async function deleteGroceryItem(id: string): Promise<void> {
    await fetch(`${API_URL}/grocery-items/${id}`, {
        method: 'DELETE'
    });
}