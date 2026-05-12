import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import GlassCard from '../../src/components/GlassCard';

export default function ArchitectureScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>System Architecture</Text>

        <GlassCard style={styles.section}>
          <View style={styles.row}>
            <Ionicons name="hardware-chip-outline" size={24} color={colors.accent} />
            <Text style={styles.sectionTitle}>Digital Twin Concept</Text>
          </View>
          <Text style={styles.text}>
            A digital twin is a virtual representation of a physical system. 
            In this simulator, the "Real Plant" represents a physical water tank equipped with sensors, 
            while the "Digital Twin" is a mathematical model running in parallel.
          </Text>
        </GlassCard>

        <GlassCard style={styles.section}>
          <View style={styles.row}>
            <Ionicons name="calculator-outline" size={24} color={colors.warning} />
            <Text style={styles.sectionTitle}>Mathematical Model</Text>
          </View>
          <View style={styles.equationBox}>
            <Text style={styles.equationText}>L_real(t+1) = L_real(t) + Inflow - Outflow + Noise - Leak</Text>
          </View>
          <View style={styles.equationBox}>
            <Text style={styles.equationText}>L_twin(t+1) = L_twin(t) + Inflow - Outflow</Text>
          </View>
          <Text style={styles.text}>
            The Twin model operates in an ideal state without noise or unexpected leaks. 
            By comparing L_real to L_twin, the system can detect anomalies (such as a leak or sensor drift).
          </Text>
        </GlassCard>

        <GlassCard style={styles.section}>
          <View style={styles.row}>
            <Ionicons name="git-branch-outline" size={24} color={colors.realTank} />
            <Text style={styles.sectionTitle}>Data Flow (Zustand)</Text>
          </View>
          <View style={styles.flowDiagram}>
            <View style={styles.flowNode}><Text style={styles.nodeText}>Engine Tick</Text></View>
            <Ionicons name="arrow-down-outline" size={20} color={colors.textSecondary} />
            <View style={styles.flowNode}><Text style={styles.nodeText}>State Update</Text></View>
            <Ionicons name="arrow-down-outline" size={20} color={colors.textSecondary} />
            <View style={styles.flowNode}><Text style={styles.nodeText}>React Context (Store)</Text></View>
            <Ionicons name="arrow-down-outline" size={20} color={colors.textSecondary} />
            <View style={styles.flowRow}>
              <View style={[styles.flowNode, {flex: 1, marginRight: 8}]}><Text style={styles.nodeText}>UI Components</Text></View>
              <View style={[styles.flowNode, {flex: 1}]}><Text style={styles.nodeText}>Chart History</Text></View>
            </View>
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
  headerTitle: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  text: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  equationBox: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  equationText: {
    color: colors.accent,
    fontFamily: 'monospace',
    fontSize: 12,
  },
  flowDiagram: {
    alignItems: 'center',
    marginTop: 8,
  },
  flowNode: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 4,
    width: '80%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)'
  },
  flowRow: {
    flexDirection: 'row',
    width: '80%',
    justifyContent: 'space-between',
  },
  nodeText: {
    color: colors.textPrimary,
    fontWeight: 'bold',
    fontSize: 12,
  }
});
