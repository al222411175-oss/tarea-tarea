import React from 'react';
import { View, Text, ScrollView, Dimensions, StyleSheet } from 'react-native';
import { LineChart, ProgressChart, PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width - 24; 
const cardWidth = Math.min(screenWidth, 360); 

const chartConfig = {
  backgroundGradientFrom: '#7a3bbd',
  backgroundGradientTo: '#7a3bbd',
  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  propsForDots: { r: '5', strokeWidth: '2', stroke: '#ff7be6' },
  propsForLabels: { fontWeight: '600' },
};

export default function ChartsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Line Chart</Text>
      <LineChart
        data={{
          labels: ['Enero', 'Febrero', 'Marzo', 'Abril'],
          datasets: [{ data: [1.1, 2.0, 5.2, 1.0] }],
          legend: ['Ventas'],
        }}
        width={cardWidth}
        height={180}
        chartConfig={chartConfig}
        style={styles.card}
        bezier
        fromZero
      />

      <Text style={styles.title}>Progress Chart</Text>
      <ProgressChart
        data={{
          labels: ['Prod', 'Prod', 'Prod'],
          data: [0.43, 0.3, 0.52],
        }}
        width={cardWidth}
        height={180}
        chartConfig={chartConfig}
        style={styles.card}
        hideLegend={false}
      />

      <Text style={styles.title}>Pie Chart</Text>
      <PieChart
        data={[
          { name: 'Seoul', population: 47, color: '#8fb3ff', legendFontColor: '#aab7c4', legendFontSize: 12 },
          { name: 'Toronto', population: 36, color: '#ff3b3b', legendFontColor: '#aab7c4', legendFontSize: 12 },
          { name: 'New York', population: 4, color: '#6aa3ff', legendFontColor: '#aab7c4', legendFontSize: 12 },
          { name: 'Madrid', population: 13, color: '#ffd166', legendFontColor: '#aab7c4', legendFontSize: 12 },
        ]}
        width={cardWidth}
        height={220}
        accessor={"population"}
        backgroundColor={"transparent"}
        paddingLeft={"0"}
        chartConfig={chartConfig}
        style={styles.card}
        hasLegend
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f1edf6',
    padding: 12,
    alignItems: 'center',
  },
  title: {
    marginTop: 6,
    marginBottom: 6,
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    alignSelf: 'center',
    marginVertical: 6,
  },
});
