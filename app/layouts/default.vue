<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()

const searchOpen = shallowRef(false)
const activeWorkspace = shallowRef('Acme, Inc.')

const workspaces = [
  { label: 'Acme, Inc.', description: 'Pro plan', initials: 'A' },
  { label: 'Northstar Labs', description: 'Hobby plan', initials: 'N' },
]

const activeWorkspaceDetails = computed(() => (
  workspaces.find(workspace => workspace.label === activeWorkspace.value) ?? workspaces[0]!
))

const workspaceNavigation: NavigationMenuItem[] = [
  {
    label: 'Workspace',
    type: 'label',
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
    type: 'label',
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
]

const utilityNavigation: NavigationMenuItem[] = [
  {
    label: 'Settings',
    icon: 'i-lucide-settings',
    to: '/settings',
  },
  {
    label: 'Help',
    icon: 'i-lucide-circle-help',
    to: '/help',
  },
]

const currentPageTitle = computed(() => route.meta.title?.toString() || 'Dashboard')

useHead({
  title: () => `${currentPageTitle.value} - Acme`,
})

const accountItems = [
  [
    { label: 'Account settings', icon: 'i-lucide-user-round', to: '/settings/profile' },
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
    { label: 'View all notifications', icon: 'i-lucide-arrow-up-right', to: '/notifications' },
  ],
]

const createItems = [
  [
    { label: 'New customer', icon: 'i-lucide-user-plus', to: '/customers/new' },
    { label: 'New order', icon: 'i-lucide-shopping-bag', to: '/orders/new' },
    { label: 'New product', icon: 'i-lucide-package-plus', to: '/products/new' },
  ],
]

const searchableNavigation = [
  ...workspaceNavigation,
  ...utilityNavigation,
].filter(item => item.type !== 'label')

const searchGroups = computed(() => [
  {
    id: 'navigation',
    label: 'Pages',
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

function openSearch() {
  searchOpen.value = true
}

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
      :max-size="20"
      :ui="{
        footer: 'border-t border-default',
      }"
    >
      <template #header="{ collapsed }">
        <UButton
          color="neutral"
          variant="ghost"
          :square="collapsed"
          class="group w-full rounded-md px-1.5"
          :class="collapsed ? 'justify-center' : 'justify-start'"
          aria-label="Switch workspace"
        >
          <UIcon name="i-lucide-stone" class="size-5" />

          <span v-if="!collapsed" class="min-w-0 flex-1 text-left">
            <span class="block truncate text-sm font-medium text-highlighted">
              Acme, Inc.
            </span>
          </span>
        </UButton>
      </template>

      <template #default="{ collapsed }">
        <UDashboardSearchButton
          :collapsed="collapsed"
          label="Search"
          @click="openSearch"
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="workspaceNavigation"
          orientation="vertical"
          tooltip
          popover
        />

        <div class="mt-auto space-y-3 pt-6">
          <UNavigationMenu
            :collapsed="collapsed"
            :items="utilityNavigation"
            orientation="vertical"
            tooltip
          />
        </div>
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
            class="group w-full rounded-md px-1.5"
            :class="collapsed ? 'justify-center' : 'justify-start'"
          >
            <UAvatar alt="Maya Chen" size="sm" class="ring-1 ring-default" />

            <span v-if="!collapsed" class="min-w-0 flex-1 text-left">
              <span class="block truncate text-xs font-medium text-highlighted">Maya Chen</span>
              <span class="block truncate text-xs font-normal text-dimmed">
                {{ activeWorkspaceDetails.description }}
              </span>
            </span>

            <UIcon
              v-if="!collapsed"
              name="i-lucide-ellipsis"
              class="size-4 shrink-0 text-dimmed transition-colors group-hover:text-muted"
            />
          </UButton>
        </UDropdownMenu>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel id="main" :ui="{ body: 'bg-default' }">
      <template #header>
        <UDashboardNavbar
          :toggle="{ color: 'neutral', variant: 'ghost', class: 'lg:hidden' }"
        >
          <template #left>
            <UDashboardSidebarCollapse class="hidden lg:flex" />

            <span class="hidden h-4 w-px bg-border lg:block mr-1" />

            <div class="flex min-w-0 items-center gap-1.5 text-sm">
              <span class="hidden truncate text-muted sm:block">{{ activeWorkspace }}</span>
              <UIcon name="i-lucide-chevron-right" class="hidden size-3.5 shrink-0 text-dimmed sm:block" />
              <span class="truncate font-medium text-highlighted">
                {{ currentPageTitle }}
              </span>
            </div>
          </template>

          <template #right>
            <UTooltip text="Search" class="sm:hidden">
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
                <UChip color="error" inset size="2xs">
                  <UButton
                    color="neutral"
                    variant="ghost"
                    icon="i-lucide-bell"
                    aria-label="Notifications"
                  />
                </UChip>
              </UTooltip>
            </UDropdownMenu>

            <UColorModeButton color="neutral" variant="ghost" />

            <UDropdownMenu
              :items="createItems"
              :content="{ align: 'end', sideOffset: 8 }"
            >
              <UButton
                label="Create"
                icon="i-lucide-plus"
                color="neutral"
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
