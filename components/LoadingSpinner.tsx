import { createHomeStyles } from "@/assets/styles/home.styles";
import useTheme from "@/hooks/useTheme";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, Text, View } from "react-native";

const LoadingSpinner = () => {
  const { colors } = useTheme();

  const homeStyles = createHomeStyles(colors);

  // Create 4 animated values (for 4 circles)
  //  Define refs individually
  const circle1 = useRef(new Animated.Value(0)).current;
  const circle2 = useRef(new Animated.Value(0)).current;
  const circle3 = useRef(new Animated.Value(0)).current;
  const circle4 = useRef(new Animated.Value(0)).current;

  const animations = [circle1, circle2, circle3, circle4];

  useEffect(() => {
    animations.forEach((anim, index) => {
      const isOdd = index % 2 !== 0;

      const bounce = Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: -15, // move up
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0, // move down
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

      // delay alternate circles (2 & 4)
      setTimeout(() => bounce.start(), isOdd ? 400 : 0);
    });
  }, []);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={homeStyles.container}
    >
      {/* <View style={homeStyles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={homeStyles.loadingText}>Loading your todos...</Text>
      </View> */}
      <View style={homeStyles.loadingContainer}>
        <View style={{ flexDirection: "row", justifyContent: "center", gap: 12 }}>
            {animations.map((anim, index) => (
          <Animated.View
            key={index}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: colors.primary,
              transform: [{ translateY: anim }],
            }}
          />
        ))}
        </View>
        {/* <Text style={homeStyles.loadingText}>Loading your todos...</Text> */}
      </View>

      
    </LinearGradient>
  );
};

export default LoadingSpinner;
