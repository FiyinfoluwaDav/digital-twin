import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Image } from 'react-native';
import { colors } from '../theme/colors';
import { Zap, Activity } from 'lucide-react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  withDelay,
  Easing
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function LoadingScreen() {
  const pulse = useSharedValue(1);
  const progress = useSharedValue(0);
  const rotate = useSharedValue(0);
  const [status, setStatus] = React.useState('INITIALIZING SIMULATION ENGINE');

  useEffect(() => {
    const statuses = [
      'BOOTING CORE MODULES...',
      'ESTABLISHING DIGITAL TWIN LINK...',
      'CALIBRATING SENSOR ARRAYS...',
      'SYSTEM READY - LAUNCHING'
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < statuses.length) {
        setStatus(statuses[i]);
        i++;
      }
    }, 1000);

    pulse.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 1000, easing: Easing.bezier(0.4, 0, 0.2, 1) }),
        withTiming(1, { duration: 1000, easing: Easing.bezier(0.4, 0, 0.2, 1) })
      ),
      -1,
      true
    );

    progress.value = withTiming(1, { duration: 4000, easing: Easing.linear });

    rotate.value = withRepeat(
      withTiming(360, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );

    return () => clearInterval(interval);
  }, []);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: 0.8 + (pulse.value - 1) * 2,
  }));

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const animatedRotateStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.backgroundGlow} />
      
      <View style={styles.content}>
        <Animated.View style={[styles.iconContainer, animatedIconStyle]}>
          <View style={styles.outerRing}>
            <Animated.View style={[styles.innerRing, animatedRotateStyle]}>
              <View style={styles.dot} />
            </Animated.View>
            <Image 
              source={require('../../assets/images/App-logo.png')} 
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
        </Animated.View>

        <Text style={styles.title}>DIGITAL TWIN</Text>
        <Text style={styles.subtitle}>{status}</Text>

        <View style={styles.progressBarContainer}>
          <Animated.View style={[styles.progressBar, animatedProgressStyle]} />
        </View>

        <View style={styles.statusRow}>
          <View style={styles.statusItem}>
            <Activity size={14} color={colors.realTank} />
            <Text style={styles.statusText}>Network: Online</Text>
          </View>
          <View style={styles.statusItem}>
            <Zap size={14} color={colors.warning} />
            <Text style={styles.statusText}>Syncing Core...</Text>
          </View>
        </View>
      </View>

      <Text style={styles.footer}>v1.0.4 Premium Enterprise Edition</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundGlow: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width * 0.75,
    backgroundColor: colors.accent,
    opacity: 0.03,
  },
  content: {
    alignItems: 'center',
    width: '80%',
  },
  iconContainer: {
    marginBottom: 40,
  },
  outerRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: 'rgba(88, 166, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: 70,
    height: 70,
  },
  innerRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(88, 166, 255, 0.3)',
  },
  dot: {
    position: 'absolute',
    top: -4,
    left: 56,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.twinTank,
    shadowColor: colors.twinTank,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 8,
    marginBottom: 8,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 2,
    marginBottom: 48,
  },
  progressBarContainer: {
    width: '100%',
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 1,
    marginBottom: 24,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.twinTank,
    shadowColor: colors.twinTank,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    color: 'rgba(255, 255, 255, 0.2)',
    fontSize: 10,
    fontWeight: '400',
    letterSpacing: 1,
  }
});
