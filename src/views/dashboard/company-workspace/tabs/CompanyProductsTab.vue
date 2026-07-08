<template>
  <div class="pa-4">
    <!-- Toolbar -->
    <v-card variant="flat" color="surface-variant" rounded="lg" class="mb-4 pa-3">
      <v-row dense align="center">
        <v-col cols="12" sm="4" md="3">
          <v-text-field
            v-model="searchQuery"
            prepend-inner-icon="mdi-magnify"
            label="Search products..."
            variant="outlined"
            density="compact"
            hide-details
            rounded="md"
            @keyup.enter="handleSearch"
          />
        </v-col>
        <v-col cols="12" sm="4" md="3">
          <v-select
            v-model="categoryFilter"
            :items="['All', 'Medication', 'Equipment', 'Supplies', 'Food']"
            label="Category"
            variant="outlined"
            density="compact"
            hide-details
            rounded="md"
            @update:model-value="fetchProducts"
          />
        </v-col>
        <v-col cols="12" sm="4" md="2">
          <v-select
            v-model="statusFilter"
            :items="['All', 'Active', 'Pending', 'Rejected']"
            label="Status"
            variant="outlined"
            density="compact"
            hide-details
            rounded="md"
            @update:model-value="fetchProducts"
          />
        </v-col>
        <v-col cols="12" md="4" class="d-flex justify-end gap-2 mt-3 mt-md-0">
          <v-btn
            icon="mdi-refresh"
            variant="tonal"
            color="primary"
            density="comfortable"
            @click="fetchProducts"
            :loading="isLoading"
          />
          <v-btn
            prepend-icon="mdi-plus"
            color="primary"
            variant="elevated"
            class="text-none"
          >
            Add Product
          </v-btn>
        </v-col>
      </v-row>
    </v-card>

    <!-- Data Table -->
    <v-card variant="outlined" rounded="lg" class="overflow-hidden">
      <v-data-table-server
        v-model:options="options"
        :headers="headers"
        :items="products"
        :items-length="totalItems"
        :loading="isLoading"
        @update:options="fetchProducts"
        hover
      >
        <template v-slot:loading>
          <v-skeleton-loader type="table-row-divider@5" class="ma-4" />
        </template>

        <template v-slot:no-data>
          <div class="py-10 text-center">
            <v-icon icon="mdi-package-variant-closed" size="48" color="grey-lighten-1" class="mb-2" />
            <div class="text-h6 text-grey-darken-1">No products found</div>
          </div>
        </template>

        <template v-slot:item.image="{ item }">
          <v-avatar size="40" rounded class="my-2 bg-grey-lighten-3">
            <v-img v-if="item.image" :src="item.image" cover></v-img>
            <v-icon v-else size="20" color="grey">mdi-image-outline</v-icon>
          </v-avatar>
        </template>

        <template v-slot:item.price="{ item }">
          <span class="font-weight-medium">${{ item.price.toFixed(2) }}</span>
        </template>

        <template v-slot:item.status="{ item }">
          <v-chip
            :color="getStatusColor(item.status)"
            size="small"
            variant="tonal"
            class="font-weight-bold"
          >
            {{ item.status }}
          </v-chip>
        </template>

        <template v-slot:item.actions="{ item }">
          <div class="d-flex justify-end gap-1">
            <v-btn icon="mdi-eye-outline" variant="text" size="small" color="primary" title="View Product" />
            <v-btn icon="mdi-pencil-outline" variant="text" size="small" color="secondary" title="Edit Product" />
            <v-menu v-if="item.status === 'Pending'">
              <template v-slot:activator="{ props }">
                <v-btn icon="mdi-dots-vertical" variant="text" size="small" v-bind="props" />
              </template>
              <v-list density="compact" rounded="lg">
                <v-list-item prepend-icon="mdi-check" title="Approve" @click="updateProductStatus(item.id, 'Approve')" />
                <v-list-item prepend-icon="mdi-close" title="Reject" @click="updateProductStatus(item.id, 'Reject')" />
              </v-list>
            </v-menu>
          </div>
        </template>
      </v-data-table-server>
    </v-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
  companyId: {
    type: [String, Number],
    required: true
  }
});

const products = ref([]);
const totalItems = ref(0);
const isLoading = ref(false);

const searchQuery = ref('');
const categoryFilter = ref('All');
const statusFilter = ref('All');
const options = ref({ page: 1, itemsPerPage: 10 });

const headers = [
  { title: 'Image', key: 'image', sortable: false, align: 'start' },
  { title: 'Product Name', key: 'name', sortable: true },
  { title: 'SKU', key: 'sku', sortable: true },
  { title: 'Category', key: 'category', sortable: true },
  { title: 'Price', key: 'price', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Created At', key: 'created_at', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
];

const getStatusColor = (status) => {
  const map = { Active: 'success', Pending: 'warning', Rejected: 'error' };
  return map[status] || 'grey';
};

const handleSearch = () => {
  options.value.page = 1;
  fetchProducts();
};

const fetchProducts = async () => {
  isLoading.value = true;
  // Mock API call
  setTimeout(() => {
    products.value = [
      { id: 1, name: 'Premium Dog Food', sku: 'DF-001', category: 'Food', price: 45.99, status: 'Active', created_at: '2025-01-15' },
      { id: 2, name: 'Surgical Scalpel', sku: 'EQ-102', category: 'Equipment', price: 12.50, status: 'Pending', created_at: '2025-02-10' },
    ].filter(p => {
      if (categoryFilter.value !== 'All' && p.category !== categoryFilter.value) return false;
      if (statusFilter.value !== 'All' && p.status !== statusFilter.value) return false;
      if (searchQuery.value && !p.name.toLowerCase().includes(searchQuery.value.toLowerCase())) return false;
      return true;
    });
    totalItems.value = products.value.length;
    isLoading.value = false;
  }, 600);
};

const updateProductStatus = (id, action) => {
  console.log(`Product ${id} marked as ${action}`);
  fetchProducts();
};

onMounted(() => {
  fetchProducts();
});
</script>

<style scoped>
.gap-1 { gap: 4px; }
.gap-2 { gap: 8px; }
</style>
