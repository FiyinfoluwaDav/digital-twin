import React from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { useSimulationStore } from '../../src/store/simulationStore';
import TankVisualizer from '../../src/components/TankVisualizer';
import MetricCard from '../../src/components/MetricCard';
import GlassCard from '../../src/components/GlassCard';

export default function DashboardScreen() {
  const { 
    realLevel, twinLevel, inflow, outflow, 
    simulationRunning, startSimulation, pauseSimulation, resetSimulation 
  } = useSimulationStore();

  const error = Math.abs(realLevel - twinLevel);
  const efficiency = 100 - (error > 100 ? 100 : error);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>System Overview</Text>
          <View style={[styles.statusBadge, { backgroundColor: simulationRunning ? colors.realTank : colors.warning }]}>
            <Text style={styles.statusText}>{simulationRunning ? 'RUNNING' : 'PAUSED'}</Text>
          </View>
        </View>

        {/* Tanks */}
        <View style={styles.tanksContainer}>
          <TankVisualizer level={realLevel} title="Real Plant" baseColor={colors.realTank} />
          <TankVisualizer level={twinLevel} title="Digital Twin" baseColor={colors.twinTank} />
        </View>

        {/* Metrics */}
        <View style={styles.metricsContainer}>
          <MetricCard title="Prediction Error" value={error.toFixed(1)} unit="%" icon="warning-outline" color={error > 5 ? colors.error : colors.accent} />
          <MetricCard title="Efficiency" value={efficiency.toFixed(1)} unit="%" icon="speedometer-outline" color={efficiency > 90 ? colors.realTank : colors.warning} />
          <MetricCard title="Inflow" value={inflow.toFixed(1)} unit="L/s" icon="arrow-down-outline" color={colors.textPrimary} />
          <MetricCard title="Outflow" value={outflow.toFixed(1)} unit="L/s" icon="arrow-up-outline" color={colors.textPrimary} />
        </View>

        {/* Quick Controls */}
        <GlassCard style={styles.controlsCard}>
          <Text style={styles.controlsTitle}>Quick Controls</Text>
          <View style={styles.buttonRow}>
            {!simulationRunning ? (
              <TouchableOpacity style={[styles.button, { backgroundColor: colors.realTank }]} onPress={startSimulation}>
                <Ionicons name="play" size={20} color="white" />
                <Text style={styles.buttonText}>Start</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={[styles.button, { backgroundColor: colors.warning }]} onPress={pauseSimulation}>
                <Ionicons name="pause" size={20} color="white" />
                <Text style={styles.buttonText}>Pause</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={[styles.button, { backgroundColor: colors.error }]} onPress={resetSimulation}>
              <Ionicons name="refresh" size={20} color="white" />
              <Text style={styles.buttonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tanksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  controlsCard: {
    padding: 16,
  },
  controlsTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 0.45,
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16,
  },
});
