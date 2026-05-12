import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Switch, TextInput, TouchableWithoutFeedback, Keyboard } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { useSimulationStore } from '../../src/store/simulationStore';
import GlassCard from '../../src/components/GlassCard';

export default function ControlsScreen() {
  const { 
    inflow, outflow, noiseIntensity, leakMode, simulationSpeed,
    setInflow, setOutflow, setNoiseIntensity, setSimulationSpeed, toggleLeakMode
  } = useSimulationStore();

  const [inflowText, setInflowText] = useState(inflow.toString());
  const [outflowText, setOutflowText] = useState(outflow.toString());
  const [noiseText, setNoiseText] = useState(noiseIntensity.toString());
  const [speedText, setSpeedText] = useState(simulationSpeed.toString());

  // Sync text inputs when sliders change
  useEffect(() => { setInflowText(inflow.toFixed(1)); }, [inflow]);
  useEffect(() => { setOutflowText(outflow.toFixed(1)); }, [outflow]);
  useEffect(() => { setNoiseText(noiseIntensity.toFixed(1)); }, [noiseIntensity]);
  useEffect(() => { setSpeedText(simulationSpeed.toFixed(1)); }, [simulationSpeed]);

  const handleTextUpdate = (text: string, setter: (val: number) => void, textSetter: (val: string) => void, min: number, max: number) => {
    textSetter(text);
    const numericValue = parseFloat(text);
    if (!isNaN(numericValue) && numericValue >= min && numericValue <= max) {
      setter(numericValue);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.headerTitle}>System Controls</Text>

          <GlassCard style={styles.section}>
            <View style={styles.row}>
              <Ionicons name="water-outline" size={24} color={colors.accent} />
              <Text style={styles.sectionTitle}>Flow Rates</Text>
            </View>
            
            <View style={styles.labelRow}>
              <Text style={styles.label}>Inflow Rate (L/s)</Text>
              <TextInput
                style={styles.input}
                value={inflowText}
                onChangeText={(t) => handleTextUpdate(t, setInflow, setInflowText, 0, 20)}
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={20}
              value={inflow}
              onValueChange={setInflow}
              minimumTrackTintColor={colors.accent}
              maximumTrackTintColor={colors.cardBorder}
              thumbTintColor={colors.accent}
            />

            <View style={styles.labelRow}>
              <Text style={styles.label}>Outflow Rate (L/s)</Text>
              <TextInput
                style={styles.input}
                value={outflowText}
                onChangeText={(t) => handleTextUpdate(t, setOutflow, setOutflowText, 0, 20)}
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={20}
              value={outflow}
              onValueChange={setOutflow}
              minimumTrackTintColor={colors.accent}
              maximumTrackTintColor={colors.cardBorder}
              thumbTintColor={colors.accent}
            />
          </GlassCard>

          <GlassCard style={styles.section}>
            <View style={styles.row}>
              <Ionicons name="pulse-outline" size={24} color={colors.warning} />
              <Text style={styles.sectionTitle}>Disturbances</Text>
            </View>

            <View style={styles.labelRow}>
              <Text style={styles.label}>Sensor Noise Intensity</Text>
              <TextInput
                style={styles.input}
                value={noiseText}
                onChangeText={(t) => handleTextUpdate(t, setNoiseIntensity, setNoiseText, 0, 10)}
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={10}
              value={noiseIntensity}
              onValueChange={setNoiseIntensity}
              minimumTrackTintColor={colors.warning}
              maximumTrackTintColor={colors.cardBorder}
              thumbTintColor={colors.warning}
            />

            <View style={styles.switchRow}>
              <Text style={styles.label}>Inject Tank Leak (-5 L/s)</Text>
              <Switch
                trackColor={{ false: colors.cardBorder, true: colors.error }}
                thumbColor={'white'}
                onValueChange={toggleLeakMode}
                value={leakMode}
              />
            </View>
          </GlassCard>

          <GlassCard style={styles.section}>
            <View style={styles.row}>
              <Ionicons name="speedometer-outline" size={24} color={colors.realTank} />
              <Text style={styles.sectionTitle}>Engine Setting</Text>
            </View>

            <View style={styles.labelRow}>
              <Text style={styles.label}>Simulation Speed (x)</Text>
              <TextInput
                style={styles.input}
                value={speedText}
                onChangeText={(t) => handleTextUpdate(t, setSimulationSpeed, setSpeedText, 0.5, 5)}
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            <Slider
              style={styles.slider}
              minimumValue={0.5}
              maximumValue={5}
              step={0.5}
              value={simulationSpeed}
              onValueChange={setSimulationSpeed}
              minimumTrackTintColor={colors.realTank}
              maximumTrackTintColor={colors.cardBorder}
              thumbTintColor={colors.realTank}
            />
          </GlassCard>

        </ScrollView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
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
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    color: colors.textPrimary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    fontSize: 14,
    minWidth: 60,
    textAlign: 'center',
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 16,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  }
});
