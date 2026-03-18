import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { MoonStarIcon, SunIcon } from 'lucide-react-native';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as React from 'react';
import { NativeStackNavigationOptions } from '@react-navigation/native-stack';

const queryClient = new QueryClient();

export {
    // Catch any errors thrown by the Layout component.
    ErrorBoundary,
} from 'expo-router';

const SCREEN_OPTIONS: NativeStackNavigationOptions = {
    title: 'Grocery List App',
    headerTransparent: false,
    headerRight: () => <ThemeToggle />,
};

export default function RootLayout() {
    const { colorScheme } = useColorScheme();

    return (
        <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
            <QueryClientProvider client={queryClient}>
                <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
                <Stack screenOptions={SCREEN_OPTIONS} />
                <PortalHost />
            </QueryClientProvider>
        </ThemeProvider>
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