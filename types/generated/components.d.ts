import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksRichText extends Struct.ComponentSchema {
  collectionName: 'components_blocks_rich_texts';
  info: {
    description: 'A basic content section (heading + rich text). Seed block to validate the page pipeline.';
    displayName: 'Rich Text';
    icon: 'align-left';
  };
  attributes: {
    content: Schema.Attribute.RichText;
    heading: Schema.Attribute.Component<'ui.heading', false>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
  };
}

export interface FooterColumn extends Struct.ComponentSchema {
  collectionName: 'components_footer_columns';
  info: {
    description: 'A titled column of links in the footer.';
    displayName: 'Footer Column';
    icon: 'layout';
  };
  attributes: {
    links: Schema.Attribute.Component<'ui.link', true>;
    title: Schema.Attribute.String;
  };
}

export interface FooterSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_links';
  info: {
    description: 'A social media link.';
    displayName: 'Social Link';
    icon: 'earth';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    platform: Schema.Attribute.Enumeration<
      ['x', 'linkedin', 'instagram', 'youtube', 'facebook', 'tiktok']
    > &
      Schema.Attribute.Required;
  };
}

export interface HeaderNavItem extends Struct.ComponentSchema {
  collectionName: 'components_header_nav_items';
  info: {
    description: 'A top-level header navigation link.';
    displayName: 'Nav Item';
    icon: 'bulletList';
  };
  attributes: {
    external: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    href: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface UiButton extends Struct.ComponentSchema {
  collectionName: 'components_ui_buttons';
  info: {
    description: 'CTA button. Maps 1:1 to the frontend Button component.';
    displayName: 'Button';
    icon: 'cursor';
  };
  attributes: {
    external: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    href: Schema.Attribute.String;
    iconName: Schema.Attribute.String;
    iconPosition: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'right'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    size: Schema.Attribute.Enumeration<['sm', 'default', 'lg']> &
      Schema.Attribute.DefaultTo<'default'>;
    variant: Schema.Attribute.Enumeration<['primary', 'ghost']> &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface UiHeading extends Struct.ComponentSchema {
  collectionName: 'components_ui_headings';
  info: {
    description: 'Section heading: eyebrow + title + description.';
    displayName: 'Heading';
    icon: 'bold';
  };
  attributes: {
    align: Schema.Attribute.Enumeration<['left', 'center']> &
      Schema.Attribute.DefaultTo<'left'>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface UiImage extends Struct.ComponentSchema {
  collectionName: 'components_ui_images';
  info: {
    description: 'A single image with alt text.';
    displayName: 'Image';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String;
    media: Schema.Attribute.Media<'images'>;
  };
}

export interface UiLink extends Struct.ComponentSchema {
  collectionName: 'components_ui_links';
  info: {
    description: 'A labeled link.';
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    external: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    href: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface UiResponsiveSpace extends Struct.ComponentSchema {
  collectionName: 'components_ui_responsive_spaces';
  info: {
    description: 'A spacing value in rem per breakpoint (desktop/tablet/mobile).';
    displayName: 'Responsive Space';
    icon: 'expand';
  };
  attributes: {
    desktop: Schema.Attribute.Float;
    mobile: Schema.Attribute.Float;
    tablet: Schema.Attribute.Float;
  };
}

export interface UiSpacing extends Struct.ComponentSchema {
  collectionName: 'components_ui_spacings';
  info: {
    description: 'Top & bottom section spacing (rem, responsive). Leave empty to use the block default.';
    displayName: 'Spacing';
    icon: 'apps';
  };
  attributes: {
    bottom: Schema.Attribute.Component<'ui.responsive-space', false> &
      Schema.Attribute.DefaultTo<{
        desktop: 5;
        mobile: 3;
        tablet: 4;
      }>;
    top: Schema.Attribute.Component<'ui.responsive-space', false> &
      Schema.Attribute.DefaultTo<{
        desktop: 5;
        mobile: 3;
        tablet: 4;
      }>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blocks.rich-text': BlocksRichText;
      'footer.column': FooterColumn;
      'footer.social-link': FooterSocialLink;
      'header.nav-item': HeaderNavItem;
      'shared.seo': SharedSeo;
      'ui.button': UiButton;
      'ui.heading': UiHeading;
      'ui.image': UiImage;
      'ui.link': UiLink;
      'ui.responsive-space': UiResponsiveSpace;
      'ui.spacing': UiSpacing;
    }
  }
}
