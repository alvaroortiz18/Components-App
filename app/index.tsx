import {
  animationMenuRoutes,
  menuRoutes,
  uiMenuRoutes,
} from "@/constants/Routes";
import MenuItem from "@/presentation/menu/MenuItem";
import ThemedView from "@/presentation/shared/ThemedView";
import { ScrollView, View } from "react-native";

const ComponentsApp = () => {
  return (
    <ThemedView margin safe>
      <ScrollView>
        
        {/* Bloque 1: Animaciones */}
        {animationMenuRoutes.map((route, index) => (
          <MenuItem
            key={route.title}
            title={route.title}
            icon={route.icon}
            name={route.name}
            isFirst={index === 0}
            isLast={index === animationMenuRoutes.length - 1}
          />
        ))}

        {/* Separador */}
        <View className="my-5" />

        {/* Bloque 2: UI */}
        {uiMenuRoutes.map((route, index) => (
          <MenuItem
            key={route.title}
            title={route.title}
            icon={route.icon}
            name={route.name}
            isFirst={index === 0}
            isLast={index === uiMenuRoutes.length - 1}
          />
        ))}

        {/* Separador */}
        <View className="my-5" />

        {/* Bloque 3: Menús */}
        {menuRoutes.map((route, index) => (
          <MenuItem
            key={route.title}
            title={route.title}
            icon={route.icon}
            name={route.name}
            isFirst={index === 0}
            isLast={index === menuRoutes.length - 1}
          />
        ))}
        
      </ScrollView>
    </ThemedView>
  );
};

export default ComponentsApp;
