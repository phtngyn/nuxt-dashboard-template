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
    breadcrumb: {
      slots: {
        link: 'text-xs',
        linkLeadingIcon: 'size-4',
        separatorIcon: 'size-4',
      },
    },
    card: {
      slots: {
        root: 'shadow-xs',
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
