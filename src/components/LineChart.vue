<template>
  <div class="chart-container">
    <!-- <h3>График для: {{ chartTitle }}</h3> -->
    <Line :data="chartData" />
  </div>
</template>

<script>
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { Line } from "vue-chartjs";

// Register Chart.js components
ChartJS.register(
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale
);

export default {
  name: "LineChart",
  components: {
    Line,
  },
  props: {
    chartData: {
      type: Object,
      default: () => ({}),
    },
    chartTitle: {
      type: String,
      default: "График",
    },
  },
  computed: {
    data() {
      return this.chartData;
    },
  },
  mounted() {},
};
</script>

<style scoped>
.chart-container {
  /* margin: 20px;
  padding: 20px; */
  border: 1px solid #ccc;
  border-radius: 5px;
  width: 900px;
  box-sizing: border-box;
}
</style>
