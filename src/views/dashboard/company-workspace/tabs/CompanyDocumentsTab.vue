<template>
  <div class="pa-4">
    <div class="d-flex justify-space-between align-center mb-4">
      <h3 class="text-h6 font-weight-bold">Company Documents</h3>
      <v-btn color="primary" variant="tonal" prepend-icon="mdi-upload" class="text-none">
        Upload Document
      </v-btn>
    </div>

    <v-card variant="outlined" rounded="lg" class="overflow-hidden">
      <v-table hover>
        <thead>
          <tr>
            <th class="text-left font-weight-bold">Document Name</th>
            <th class="text-left font-weight-bold">Upload Date</th>
            <th class="text-left font-weight-bold">Status</th>
            <th class="text-right font-weight-bold">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="isLoading">
            <td colspan="4" class="pa-0">
              <v-skeleton-loader type="table-row@3" />
            </td>
          </tr>
          <tr v-else-if="documents.length === 0">
            <td colspan="4" class="text-center py-8 text-medium-emphasis">
              No documents available.
            </td>
          </tr>
          <tr v-else v-for="doc in documents" :key="doc.id">
            <td class="py-3">
              <div class="d-flex align-center gap-3">
                <v-avatar color="primary-lighten-4" size="40" rounded>
                  <v-icon color="primary">mdi-file-document-outline</v-icon>
                </v-avatar>
                <div>
                  <div class="font-weight-medium">{{ doc.name }}</div>
                  <div class="text-caption text-medium-emphasis">{{ doc.type }}</div>
                </div>
              </div>
            </td>
            <td>{{ doc.upload_date }}</td>
            <td>
              <v-chip
                :color="getStatusColor(doc.status)"
                size="small"
                variant="tonal"
                class="font-weight-medium"
              >
                {{ doc.status }}
              </v-chip>
            </td>
            <td class="text-right">
              <v-btn icon="mdi-eye-outline" variant="text" size="small" color="primary" @click="previewDoc(doc)" title="Preview" />
              <v-btn icon="mdi-download-outline" variant="text" size="small" color="secondary" title="Download" />
              <v-menu v-if="doc.status === 'Pending'">
                <template v-slot:activator="{ props }">
                  <v-btn icon="mdi-dots-vertical" variant="text" size="small" v-bind="props" />
                </template>
                <v-list density="compact" rounded="lg">
                  <v-list-item prepend-icon="mdi-check" title="Approve" @click="updateStatus(doc.id, 'Approved')" />
                  <v-list-item prepend-icon="mdi-close" title="Reject" @click="updateStatus(doc.id, 'Rejected')" />
                </v-list>
              </v-menu>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Preview Dialog -->
    <v-dialog v-model="previewDialog.show" max-width="800">
      <v-card rounded="xl">
        <v-card-title class="d-flex justify-space-between align-center pa-4 bg-surface-variant">
          <span>{{ previewDialog.doc?.name }}</span>
          <v-btn icon="mdi-close" variant="text" density="comfortable" @click="previewDialog.show = false" />
        </v-card-title>
        <v-card-text class="pa-0 bg-grey-lighten-3 d-flex justify-center align-center" style="min-height: 400px;">
          <v-icon size="64" color="grey">mdi-file-eye-outline</v-icon>
          <span class="ml-2 text-medium-emphasis">Document Preview Not Available</span>
        </v-card-text>
      </v-card>
    </v-dialog>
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

const documents = ref([]);
const isLoading = ref(true);
const previewDialog = ref({ show: false, doc: null });

const getStatusColor = (status) => {
  const map = { Approved: 'success', Pending: 'warning', Rejected: 'error' };
  return map[status] || 'grey';
};

const fetchDocuments = async () => {
  isLoading.value = true;
  // Mock API call
  setTimeout(() => {
    documents.value = [
      { id: 1, name: 'Commercial Register.pdf', type: 'Commercial Register', upload_date: '2025-01-10', status: 'Approved' },
      { id: 2, name: 'Tax Card 2025.pdf', type: 'Tax Card', upload_date: '2025-01-12', status: 'Pending' },
      { id: 3, name: 'ISO Certificate.jpg', type: 'ISO Certificate', upload_date: '2025-02-05', status: 'Pending' },
    ];
    isLoading.value = false;
  }, 500);
};

const previewDoc = (doc) => {
  previewDialog.value = { show: true, doc };
};

const updateStatus = (id, status) => {
  const doc = documents.value.find(d => d.id === id);
  if (doc) doc.status = status;
};

onMounted(() => {
  fetchDocuments();
});
</script>

<style scoped>
.gap-3 { gap: 12px; }
</style>
