import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import { colors } from '../theme/colors';
import GlassCard from './GlassCard';

interface TankVisualizerProps {
  level: number; // 0 to 100
  title: string;
  baseColor: string;
}

export default function TankVisualizer({ level, title, baseColor }: TankVisualizerProps) {
  const animatedLevel = useSharedValue(level);

  useEffect(() => {
    animatedLevel.value = withTiming(level, { duration: 500 });
  }, [level]);

  const fillStyle = useAnimatedStyle(() => {
    return {
      height: `${animatedLevel.value}%`,
      backgroundColor: baseColor,
    };
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <GlassCard style={styles.tankOuter}>
        <View style={styles.tankInner}>
          <Animated.View style={[styles.fill, fillStyle]} />
        </View>
        {/* Measurement lines */}
        <View style={styles.linesContainer}>
          <View style={styles.line} />
          <View style={styles.line} />
          <View style={styles.line} />
          <View style={styles.line} />
        </View>
      </GlassCard>
      <Text style={[styles.levelText, { color: baseColor }]}>{level.toFixed(1)}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 10,
    flex: 1,
  },
  title: {
    color: colors.textPrimary,
    marginBottom: 8,
    fontWeight: 'bold',
    fontSize: 16,
  },
  tankOuter: {
    height: 250,
    width: 100,
    padding: 4,
    borderRadius: 12,
    position: 'relative',
  },
  tankInner: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  fill: {
    width: '100%',
    opacity: 0.8,
  },
  linesContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    zIndex: 10,
  },
  line: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  levelText: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
