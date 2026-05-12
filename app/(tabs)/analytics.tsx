import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors } from '../../src/theme/colors';
import { useSimulationStore } from '../../src/store/simulationStore';
import GlassCard from '../../src/components/GlassCard';
import MetricCard from '../../src/components/MetricCard';

const screenWidth = Dimensions.get('window').width;

export default function AnalyticsScreen() {
  const { history } = useSimulationStore();

  // We need at least 2 points to render a chart without error in older versions of chart-kit
  const chartData = history.length > 1 ? history : [...history, { time: 1, real: 50, twin: 50, error: 0 }];

  const labels = chartData.map(d => d.time.toString());
  const realData = chartData.map(d => d.real);
  const twinData = chartData.map(d => d.twin);
  const errorData = chartData.map(d => Math.abs(d.error));

  const latestError = errorData[errorData.length - 1] || 0;
  const avgError = errorData.reduce((a, b) => a + b, 0) / (errorData.length || 1);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>System Analytics</Text>

        {/* Real vs Twin Graph */}
        <GlassCard style={styles.chartCard}>
          <Text style={styles.chartTitle}>Real vs Twin Level</Text>
          <View style={styles.legendContainer}>
             <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: colors.realTank }]} /><Text style={styles.legendText}>Real</Text></View>
             <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: colors.twinTank }]} /><Text style={styles.legendText}>Twin</Text></View>
          </View>
          <LineChart
            data={{
              labels: labels.slice(-10), // Show only last 10 labels to avoid clutter
              datasets: [
                { data: realData, color: () => colors.realTank },
                { data: twinData, color: () => colors.twinTank }
              ]
            }}
            width={screenWidth - 64}
            height={220}
            chartConfig={{
              backgroundColor: 'transparent',
              backgroundGradientFrom: colors.cardBackground,
              backgroundGradientFromOpacity: 0,
              backgroundGradientTo: colors.cardBackground,
              backgroundGradientToOpacity: 0,
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: { r: '3', strokeWidth: '1' }
            }}
            bezier
            style={styles.chartStyle}
            withDots={false}
          />
        </GlassCard>

        {/* Error Graph */}
        <GlassCard style={styles.chartCard}>
          <Text style={styles.chartTitle}>Prediction Error</Text>
          <LineChart
            data={{
              labels: labels.slice(-10),
              datasets: [{ data: errorData, color: () => colors.error }]
            }}
            width={screenWidth - 64}
            height={180}
            chartConfig={{
              backgroundColor: 'transparent',
              backgroundGradientFromOpacity: 0,
              backgroundGradientToOpacity: 0,
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(248, 81, 73, ${opacity})`, // Error color
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            }}
            bezier
            style={styles.chartStyle}
            withDots={false}
          />
        </GlassCard>

        {/* Performance Metrics */}
        <View style={styles.metricsContainer}>
          <MetricCard title="Latest Error" value={latestError.toFixed(1)} unit="%" icon="alert-circle-outline" color={latestError > 5 ? colors.error : colors.textPrimary} />
          <MetricCard title="Avg Error" value={avgError.toFixed(1)} unit="%" icon="analytics-outline" color={colors.accent} />
        </View>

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
  chartCard: {
    marginBottom: 20,
    alignItems: 'center',
    paddingHorizontal: 0, // Chart requires specific widths
  },
  chartTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    alignSelf: 'flex-start',
    marginLeft: 16,
  },
  chartStyle: {
    marginVertical: 8,
    borderRadius: 16,
  },
  legendContainer: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginLeft: 16,
    marginBottom: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 4,
  },
  legendText: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});
