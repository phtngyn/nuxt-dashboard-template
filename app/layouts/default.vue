<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()

const searchOpen = shallowRef(false)
const activeWorkspace = shallowRef('Acme, Inc.')

function openSearch() {
  searchOpen.value = true
}

const workspaces = [
  { label: 'Acme, Inc.', description: 'Business workspace', icon: 'i-lucide-building-2' },
  { label: 'Side project', description: 'Personal workspace', icon: 'i-lucide-shapes' },
]

const activeWorkspaceDetails = computed(() => (
  workspaces.find(workspace => workspace.label === activeWorkspace.value) ?? workspaces[0]!
))

const navigations = [[
  {
    label: 'Workspace',
    type: 'label' as const,
  },
  {
    label: 'Overview',
    icon: 'i-lucide-layout-dashboard',
    to: '/',
  },
  {
    label: 'Analytics',
    icon: 'i-lucide-chart-no-axes-combined',
    to: '/analytics',
  },
  {
    label: 'Customers',
    icon: 'i-lucide-users',
    to: '/customers',
  },
  {
    label: 'Orders',
    icon: 'i-lucide-shopping-bag',
    to: '/orders',
    badge: '8',
  },
  {
    label: 'Manage',
    type: 'label' as const,
  },
  {
    label: 'Products',
    icon: 'i-lucide-package',
    to: '/products',
  },
  {
    label: 'Campaigns',
    icon: 'i-lucide-megaphone',
    to: '/campaigns',
  },
], [
  {
    label: 'Settings',
    icon: 'i-lucide-settings-2',
    to: '/settings',
  },
  {
    label: 'Help & support',
    icon: 'i-lucide-circle-help',
    to: '/help',
  },
]] satisfies NavigationMenuItem[][]

const currentPageTitle = computed(() => route.meta.title?.toString() || 'Dashboard')

useHead({
  title: () => `${currentPageTitle.value} · Acme`,
})

const workspaceItems = computed(() => [
  workspaces.map(workspace => ({
    ...workspace,
    onSelect: () => {
      activeWorkspace.value = workspace.label
    },
    trailingIcon: activeWorkspace.value === workspace.label ? 'i-lucide-check' : undefined,
  })),
  [
    { label: 'Workspace settings', icon: 'i-lucide-settings-2', to: '/settings' },
    { label: 'Create workspace', icon: 'i-lucide-plus' },
  ],
])

const accountItems = [
  [
    { label: 'Maya Chen', type: 'label' as const },
  ],
  [
    { label: 'Profile', icon: 'i-lucide-user-round', to: '/settings/profile' },
    { label: 'Billing', icon: 'i-lucide-credit-card', to: '/settings/billing' },
    { label: 'Keyboard shortcuts', icon: 'i-lucide-keyboard', kbds: ['?'] },
  ],
  [
    { label: 'Sign out', icon: 'i-lucide-log-out' },
  ],
]

const notificationItems = [
  [
    { label: 'Notifications', type: 'label' as const },
  ],
  [
    {
      label: 'New order received',
      description: 'Order #1048 was placed for $240.00',
      icon: 'i-lucide-shopping-bag',
    },
    {
      label: 'Monthly report is ready',
      description: 'Your June performance report is available',
      icon: 'i-lucide-chart-no-axes-combined',
    },
    {
      label: 'New team member',
      description: 'Jordan Lee joined the workspace',
      icon: 'i-lucide-user-plus',
    },
  ],
  [
    { label: 'View all notifications', icon: 'i-lucide-arrow-right', to: '/notifications' },
  ],
]

const createItems = [
  [
    { label: 'New customer', icon: 'i-lucide-user-plus', to: '/customers/new' },
    { label: 'New order', icon: 'i-lucide-shopping-bag', to: '/orders/new' },
    { label: 'New product', icon: 'i-lucide-package-plus', to: '/products/new' },
  ],
]

const searchableNavigation = [...navigations[0]!, ...navigations[1]!]
  .filter(item => !('type' in item) || item.type !== 'label')

const searchGroups = computed(() => [
  {
    id: 'navigation',
    label: 'Navigate',
    items: searchableNavigation.map(item => ({
      label: item.label,
      icon: item.icon,
      to: item.to,
      onSelect: () => {
        searchOpen.value = false
      },
    })),
  },
  {
    id: 'actions',
    label: 'Quick actions',
    items: createItems.flat().map(item => ({
      label: item.label,
      icon: item.icon,
      to: item.to,
      onSelect: () => {
        searchOpen.value = false
      },
    })),
  },
])

defineShortcuts({
  meta_k: openSearch,
})
</script>

<template>
  <UDashboardGroup storage-key="dashboard-shell">
    <UDashboardSidebar
      id="main-sidebar"
      collapsible
      resizable
      :default-size="17"
      :min-size="14"
      :max-size="22"
      class="bg-elevated/30"
      :ui="{
        footer: 'border-t border-default',
      }"
    >
      <template #header="{ collapsed }">
        <UDropdownMenu
          :items="workspaceItems"
          :content="{
            align: 'start',
            side: collapsed ? 'right' : 'bottom',
            sideOffset: 8,
          }"
          :ui="{ content: 'w-64' }"
        >
          <UButton
            color="neutral"
            variant="ghost"
            :square="collapsed"
            class="w-full px-1.5"
            :class="collapsed ? 'justify-center' : 'justify-start'"
          >
            <span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-inverted text-inverted shadow-xs">
              <UIcon name="i-lucide-command" class="size-4.5" />
            </span>

            <span v-if="!collapsed" class="min-w-0 flex-1 text-left">
              <span class="block truncate text-sm font-semibold text-highlighted">
                {{ activeWorkspace }}
              </span>
              <span class="block truncate text-xs font-normal text-muted">
                {{ activeWorkspaceDetails.description }}
              </span>
            </span>

            <UIcon
              v-if="!collapsed"
              name="i-lucide-chevrons-up-down"
              class="size-4 shrink-0 text-dimmed"
            />
          </UButton>
        </UDropdownMenu>
      </template>

      <template #default="{ collapsed }">
        <UDashboardSearchButton
          :collapsed="collapsed"
          label="Search"
          class="mb-3"
          @click="openSearch"
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="navigations[0]"
          orientation="vertical"
          tooltip
          popover
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="navigations[1]"
          orientation="vertical"
          tooltip
          class="mt-auto"
        />
      </template>

      <template #footer="{ collapsed }">
        <UDropdownMenu
          :items="accountItems"
          :content="{
            align: 'start',
            side: collapsed ? 'right' : 'top',
            sideOffset: 8,
          }"
          :ui="{ content: 'w-60' }"
        >
          <UButton
            color="neutral"
            variant="ghost"
            :square="collapsed"
            class="w-full px-1.5"
            :class="collapsed ? 'justify-center' : 'justify-start'"
          >
            <UAvatar alt="Maya Chen" size="sm" />

            <span v-if="!collapsed" class="min-w-0 flex-1 text-left">
              <span class="block truncate text-sm font-medium text-highlighted">Maya Chen</span>
              <span class="block truncate text-xs font-normal text-muted">maya@acme.com</span>
            </span>

            <UIcon
              v-if="!collapsed"
              name="i-lucide-chevrons-up-down"
              class="size-4 shrink-0 text-dimmed"
            />
          </UButton>
        </UDropdownMenu>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel id="main" :ui="{ body: 'p-0' }">
      <template #header>
        <UDashboardNavbar>
          <template #left>
            <UDashboardSidebarCollapse class="hidden lg:flex" />

            <span class="hidden h-4 w-px bg-border lg:block" />

            <span class="ml-1 truncate text-sm font-medium text-highlighted">
              {{ currentPageTitle }}
            </span>
          </template>

          <template #right>
            <UTooltip text="Search" :kbds="['meta', 'K']">
              <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-search"
                aria-label="Search"
                @click="openSearch"
              />
            </UTooltip>

            <UDropdownMenu
              :items="notificationItems"
              :content="{ align: 'end', sideOffset: 8 }"
              :ui="{ content: 'w-80' }"
            >
              <UTooltip text="Notifications">
                <UChip color="error" inset>
                  <UButton
                    color="neutral"
                    variant="ghost"
                    icon="i-lucide-bell"
                    aria-label="Notifications"
                  />
                </UChip>
              </UTooltip>
            </UDropdownMenu>

            <UColorModeButton />

            <UDropdownMenu
              :items="createItems"
              :content="{ align: 'end', sideOffset: 8 }"
            >
              <UButton
                label="Create"
                icon="i-lucide-plus"
                trailing-icon="i-lucide-chevron-down"
                class="hidden sm:flex"
              />
            </UDropdownMenu>
          </template>
        </UDashboardNavbar>
      </template>

      <template #body>
        <slot />
      </template>
    </UDashboardPanel>

    <UDashboardSearch
      v-model:open="searchOpen"
      :groups="searchGroups"
      placeholder="Search pages and actions..."
    />
  </UDashboardGroup>
</template>
