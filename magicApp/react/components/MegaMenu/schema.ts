export const footerschema = {
  title: 'Footer Links',
  description: 'Component for footer links and social media icons',
  type: 'object',
  properties: {
    content: {
      type: 'array',
      title: 'Footer Links',
      items: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            title: 'Link Title',
            default: '',
          },
          icon: {
            type: 'string',
            title: 'Icon',
            widget: {
              'ui:widget': 'image-uploader',
            },
          },
          openNewTab: {
            type: 'boolean',
            title: 'Open in New Tab',
            default: false,
          },
          link: {
            type: 'string',
            title: 'Link URL',
            default: '',
          },
        },
      },
    },
    bottom: {
      type: 'object',
      title: 'Bottom Section',
      properties: {
        save1App: {
          type: 'object',
          title: 'Save1 App',
          properties: {
            icon: {
              type: 'string',
              title: 'Save1 App Icon',
              widget: {
                'ui:widget': 'image-uploader',
              },
            },
            appStoreLink: {
              type: 'string',
              title: 'Save1 App Store Link',
              default: '',
            },
            googlePlayLink: {
              type: 'string',
              title: 'Save1 Google Play Link',
              default: '',
            },
          },
        },
        mvpApp: {
          type: 'object',
          title: 'MVP App',
          properties: {
            icon: {
              type: 'string',
              title: 'MVP App Icon',
              widget: {
                'ui:widget': 'image-uploader',
              },
            },
            appStoreLink: {
              type: 'string',
              title: 'MVP App Store Link',
              default: '',
            },
            googlePlayLink: {
              type: 'string',
              title: 'MVP Google Play Link',
              default: '',
            },
          },
        },
        instagram: {
          type: 'object',
          title: 'Instagram',
          properties: {
            icon: {
              type: 'string',
              title: 'Instagram Icon',
              widget: {
                'ui:widget': 'image-uploader',
              },
            },
            link: {
              type: 'string',
              title: 'Instagram Link',
              default: '',
            },
          },
        },
        facebook: {
          type: 'object',
          title: 'Facebook',
          properties: {
            icon: {
              type: 'string',
              title: 'Facebook Icon',
              widget: {
                'ui:widget': 'image-uploader',
              },
            },
            link: {
              type: 'string',
              title: 'Facebook Link',
              default: '',
            },
          },
        },
      },
    },
  },
}

const subMenuTypeMenu = {
  type: 'array',
  title: 'Menu Items',
  items: {
    type: 'object',
    properties: {
      type: {
        type: 'string',
        title: 'Item Type',
        enum: ['internal', 'external'],
        default: 'internal',
      },
      href: {
        type: 'string',
        title: 'Link URL',
        default: '/roupas',
      },
      tagTitle: {
        type: 'string',
        title: 'Tag Title',
        default: 'Calças',
      },
      text: {
        type: 'string',
        title: 'Text',
        default: 'Calças',
      },
    },
  },
}

const subMenuTypeImages = {
  type: 'array',
  title: 'Image Links',
  items: {
    type: 'object',
    properties: {
      __editorItemTitle: {
        type: 'string',
        title: 'Título',
        default: '',
      },
      link: {
        type: 'object',
        title: 'Link',
        properties: {
          url: {
            type: 'string',
            title: 'Link URL',
            default: '/',
          },
        },
      },
      image: {
        type: 'string',
        title: 'Image',
        widget: {
          'ui:widget': 'image-uploader',
        },
      },
    },
  },
}

const subMenuTypeAccordion = {
  type: 'array',
  title: 'Brand Items',
  items: {
    type: 'object',
    properties: {
      logo: {
        type: 'string',
        title: 'Brand Logo',
        widget: {
          'ui:widget': 'image-uploader',
        },
      },
      __editorItemTitle: {
        type: 'string',
        title: 'Brand Title',
        default: 'Adidas',
      },
      items: {
        type: 'array',
        title: 'Sub-items',
        items: {
          type: 'object',
          properties: {
            type: {
              type: 'string',
              title: 'Item Type',
              enum: ['internal', 'external'],
              default: 'internal',
            },
            href: {
              type: 'string',
              title: 'Link URL',
              default: '/tenis',
            },
            tagTitle: {
              type: 'string',
              title: 'Tag Title',
              default: '',
            },
            text: {
              type: 'string',
              title: 'Text',
              default: '',
            },
          },
          required: ['type', 'href', 'text'],
        },
      },
      seeAllLabel: {
        type: 'string',
        title: 'Ver todos label',
        default: 'Tudo em família',
      },
      seeAllLink: {
        type: 'string',
        title: 'Ver todos link',
        default: '',
      },
    },
  },
}

const subMenuTypeInfoCards = {
  type: 'array',
  title: 'Info Cards',
  items: {
    type: 'object',
    properties: {
      imageUrl: {
        type: 'string',
        title: 'Image URL',
        widget: {
          'ui:widget': 'image-uploader',
        },
      },
      text: {
        type: 'string',
        title: 'Texto do card',
        default: '',
      },
      url: {
        type: 'string',
        title: 'Url',
        default: '',
      },
      textPosition: {
        type: 'string',
        title: 'Posição do texto',
        enum: ['botton', 'top'],
        default: 'botton',
      },
    },
  },
}

const subMenuTypeLinkFooter = {
  type: 'object',
  title: 'Footer Links',
  properties: {
    __editorItemTitle: {
      type: 'string',
      title: 'Título',
      default: '',
    },
    linkTitle: {
      type: 'string',
      title: 'Título do link',
      description: 'Link será utilizado no rodapé de cada coluna.',
    },
  },
}

const subMenuItem = {
  type: 'array',
  title: 'Menu Items',
  items: {
    type: 'object',
    properties: {
      __editorItemTitle: {
        type: 'string',
        title: 'Título',
        default: '',
      },
      mobileTitle: {
        type: 'string',
        title: 'Título no mobile',
        description:
          'Nome exibido apenas no mobile. Se ficar vazio, usa o título padrão.',
        default: '',
      },
      linkTitle: {
        type: 'string',
        title: 'Título do link',
        description:
          'Título alternativo que será utilizado no rodapé de cada coluna (Por padrão será utilizado o título padrão)',
      },
      mobileItems: {
        type: 'array',
        title: 'Cards exibidos só no mobile (opcional)',
        items: {
          type: 'object',
          properties: {
            text: { type: 'string', title: 'Texto do card' },
            imageUrl: {
              type: 'string',
              title: 'Image URL',
              widget: { 'ui:widget': 'image-uploader' },
            },
            url: { type: 'string', title: 'Url' },
          },
        },
      },
      linkLabel: {
        type: 'string',
        title: 'Texto do ver todos',
      },
      link: {
        type: 'string',
        title: 'Link URL',
      },
      isMagic: {
        type: 'boolean',
        title: 'É Magicfeet',
        default: false,
      },
      fullWidth: {
        title: 'Ocupa toda a linha',
        type: 'boolean',
        default: false,
      },
      column: {
        title: 'Posição nas colunas',
        type: 'string',
        enum: ['1', '2', '3', '4', '5'],
        default: '1',
      },
      type: {
        title: 'Tipo de menu',
        type: 'string',
        enum: [
          'menu',
          'marcas',
          'button',
          'accordion',
          'tamanho',
          'infoCards',
          'linkFooter',
        ],
        default: 'menu',
      },
    },
    required: ['type'],
    dependencies: {
      type: {
        oneOf: [
          {
            properties: {
              type: {
                enum: ['menu'],
              },
              items: subMenuTypeMenu,
            },
          },
          {
            properties: {
              type: {
                enum: ['marcas'],
              },
              items: subMenuTypeImages,
            },
          },
          {
            properties: {
              type: {
                enum: ['button'],
              },
              items: subMenuTypeImages,
            },
          },
          {
            properties: {
              type: {
                enum: ['accordion'],
              },
              items: subMenuTypeAccordion,
            },
          },
          {
            properties: {
              type: {
                enum: ['infoCards'],
              },
              items: subMenuTypeInfoCards,
            },
          },
          {
            properties: {
              type: {
                enum: ['tamanho'],
              },
              items: subMenuTypeMenu,
            },
          },
          {
            properties: {
              type: {
                enum: ['linkFooter'],
              },
              items: subMenuTypeLinkFooter,
            },
          },
        ],
      },
    },
  },
}

export const schema = {
  title: 'Mega Menu',
  description:
    'Menu item that includes a banner with separate mobile and desktop images',
  type: 'object',
  properties: {
    items: {
      type: 'array',
      title: 'Menu Items',
      items: {
        type: 'object',
        properties: {
          type: {
            type: 'string',
            title: 'Item Type',
            enum: ['internal', 'external'],
            default: 'internal',
          },
          href: {
            type: 'string',
            title: 'Link URL',
            default: '/novidades',
          },
          tagTitle: {
            type: 'string',
            title: 'Tag Title',
            default: 'Novidades',
          },
          __editorItemTitle: {
            type: 'string',
            title: 'Título',
            default: 'Novidades',
          },
          banner: {
            type: 'object',
            title: 'Banner',
            properties: {
              title: {
                type: 'string',
                title: 'Banner Title',
              },
              logo: {
                type: 'string',
                title: 'Banner Logo',
                widget: { 'ui:widget': 'image-uploader' },
              },
              image: {
                type: 'object',
                title: 'Banner Images',
                properties: {
                  mobile: {
                    type: 'string',
                    title: 'Mobile Image',
                    widget: {
                      'ui:widget': 'image-uploader',
                    },
                  },
                  desktop: {
                    type: 'string',
                    title: 'Desktop Image',
                    widget: {
                      'ui:widget': 'image-uploader',
                    },
                  },
                },
              },
              link: {
                type: 'object',
                title: 'Banner Link',
                properties: {
                  url: {
                    type: 'string',
                    title: 'Link URL',
                    default: '/',
                  },
                },
              },
            },
          },
          items: subMenuItem,
        },
      },
    },
    footerLinks: footerschema,
  },
}
