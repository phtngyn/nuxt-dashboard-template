export default defineAppConfig({
  ui: {
    colors: {
      warning: 'amber',
      neutral: 'neutral',
    },
    button: {
      variants: {
        size: {
          md: {
            leadingIcon: 'size-4',
            trailingIcon: 'size-4',
          },
        },
      },
    },
    badge: {
      variants: {
        size: {
          md: {
            leadingIcon: 'size-4',
            trailingIcon: 'size-4',
          },
        },
      },
    },

    table: {
      slots: {
        root: 'overflow-x-auto',
        base: 'w-full text-left',
        thead: 'bg-elevated/30',
        tbody: 'divide-y divide-default/70 [&>tr]:transition-colors [&>tr]:hover:bg-elevated/40',
        th: 'px-4 py-2.5 text-xs font-medium text-dimmed first:pl-5 last:pr-5',
        td: 'px-4 py-3 text-xs first:pl-5 last:pr-5',
        separator: 'bg-border',
      },
    },

    navigationMenu: {
      slots: {
        linkLeadingIcon: 'size-4',
        linkTrailingIcon: 'size-4',
        childLinkIcon: 'size-4',
      },
    },

    dashboardNavbar: {
      slots: {
        icon: 'size-4',
        title: 'text-sm',
      },
    },

    select: {
      variants: {
        size: {
          md: {
            leadingIcon: 'size-4',
          },
        },
      },
    },

    dropdownMenu: {
      variants: {
        size: {
          md: {
            itemLeadingIcon: 'size-4',
          },
        },
      },
    },

  },
})
