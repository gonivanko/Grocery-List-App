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
    const groceryItem: GroceryItem = {
        id: Date.now().toString(),
        name: "",
        amount: 1,
        isBought: false,
    }
    const response = await fetch(`${API_URL}/grocery-items`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(groceryItem),
    })
    return await response.json();
}

export async function updateGroceryItem(groceryItem: GroceryItem) {
    const response = await fetch(`${API_URL}/grocery-items/${groceryItem.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(groceryItem),
    });

    return await response.json();
}

export async function deleteGroceryItem(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/grocery-items/${id}`, {
        method: 'DELETE'
    });
    return await response.json();
}


console.log("API:", getGroceryItems());