import { Baby, Eye, GraduationCap, Heart, HeartHandshake, Home, Landmark, Layers, LifeBuoy, Mountain, Shield, Sprout, Stethoscope, Sun, Sunrise, Users, type LucideIcon } from "lucide-react";

/** Maps icon names used in JSON content to Lucide icons. Add a line here to make a new icon available to editors. */
const icons: Record<string, LucideIcon> = {
  baby: Baby, eye: Eye, "graduation-cap": GraduationCap, heart: Heart, "heart-handshake": HeartHandshake, home: Home,
  landmark: Landmark, layers: Layers, "life-buoy": LifeBuoy, mountain: Mountain, shield: Shield, sprout: Sprout,
  stethoscope: Stethoscope, sun: Sun, sunrise: Sunrise, users: Users,
};

export function Icon({ name, ...props }: { name: string } & React.ComponentProps<LucideIcon>) {
  const C = icons[name] ?? Heart;
  return <C aria-hidden="true" {...props} />;
}
