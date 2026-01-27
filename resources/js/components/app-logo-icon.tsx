import type { ComponentProps } from 'react';
import { Zap } from 'lucide-react';

/**
 * Logo icon for Electrigator: electric car trip planner.
 * Uses Lucide Zap (lightning) for electric / charge / energy.
 */
export default function AppLogoIcon(props: ComponentProps<typeof Zap>) {
    return <Zap {...props} />;
}
