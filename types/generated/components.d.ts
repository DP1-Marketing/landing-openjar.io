import type { Schema, Struct } from '@strapi/strapi';

export interface BentoItem extends Struct.ComponentSchema {
  collectionName: 'components_bento_items';
  info: {
    description: 'A card in a Bento block: number (auto), optional status pill, title, description, optional image. The FIRST item is rendered as the large feature (left column, spans both rows, shows its image).';
    displayName: 'Bento Item';
    icon: 'grid';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'ui.image', false>;
    status: Schema.Attribute.String;
    statusTone: Schema.Attribute.Enumeration<['brand', 'outline']> &
      Schema.Attribute.DefaultTo<'brand'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksBento extends Struct.ComponentSchema {
  collectionName: 'components_blocks_bentos';
  info: {
    description: 'Asymmetric bento grid of numbered feature cards. The first item is the large feature (left column, spans both rows); the rest fill a 2x2 on the right.';
    displayName: 'Bento';
    icon: 'grid';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    items: Schema.Attribute.Component<'bento.item', true>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
  };
}

export interface BlocksCompare extends Struct.ComponentSchema {
  collectionName: 'components_blocks_compares';
  info: {
    description: 'Side-by-side comparison of framed panels (e.g. before vs after).';
    displayName: 'Compare';
    icon: 'layout';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    panels: Schema.Attribute.Component<'compare.panel', true>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
  };
}

export interface BlocksCta extends Struct.ComponentSchema {
  collectionName: 'components_blocks_ctas';
  info: {
    description: 'Call-to-action: heading + email signup form (representative UI) + fine print + optional SSO link.';
    displayName: 'CTA';
    icon: 'envelop';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    buttonHref: Schema.Attribute.String;
    buttonLabel: Schema.Attribute.String;
    finePrint: Schema.Attribute.Text;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    hubspotFormId: Schema.Attribute.String;
    hubspotPortalId: Schema.Attribute.String;
    hubspotRegion: Schema.Attribute.String;
    placeholder: Schema.Attribute.String;
    showSso: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
    ssoHref: Schema.Attribute.String;
    ssoLabel: Schema.Attribute.String;
    subhead: Schema.Attribute.Text;
  };
}

export interface BlocksDefList extends Struct.ComponentSchema {
  collectionName: 'components_blocks_def_lists';
  info: {
    description: 'A two-column list of term + description rows, divided by hairlines.';
    displayName: 'Definition List';
    icon: 'bulletList';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'deflist.row', true>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
  };
}

export interface BlocksGrid extends Struct.ComponentSchema {
  collectionName: 'components_blocks_grids';
  info: {
    description: 'A responsive grid of cards, optionally numbered (e.g. how-it-works steps).';
    displayName: 'Grid';
    icon: 'grid';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    cards: Schema.Attribute.Component<'grid.card', true>;
    columns: Schema.Attribute.Enumeration<['2', '3', '4']> &
      Schema.Attribute.DefaultTo<'3'>;
    numbered: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
  };
}

export interface BlocksHero extends Struct.ComponentSchema {
  collectionName: 'components_blocks_heroes';
  info: {
    description: 'Hero section: badge, title, description, CTA buttons, fine print.';
    displayName: 'Hero';
    icon: 'star';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    badge: Schema.Attribute.String;
    badgeIcon: Schema.Attribute.String;
    badgeVersion: Schema.Attribute.String;
    buttons: Schema.Attribute.Component<'ui.button', true>;
    description: Schema.Attribute.Text;
    descriptionSize: Schema.Attribute.Enumeration<
      ['xxl', 'xl', 'l', 'm', 's', 'xs']
    > &
      Schema.Attribute.DefaultTo<'l'>;
    finePrint: Schema.Attribute.Text;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
    titleSize: Schema.Attribute.Enumeration<
      ['xxl', 'xl', 'l', 'm', 's', 'xs']
    > &
      Schema.Attribute.DefaultTo<'xxl'>;
    titleTag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    > &
      Schema.Attribute.DefaultTo<'h1'>;
  };
}

export interface BlocksImage extends Struct.ComponentSchema {
  collectionName: 'components_blocks_images';
  info: {
    description: 'A single image (max 1200px wide) with alt text.';
    displayName: 'Image';
    icon: 'picture';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    image: Schema.Attribute.Component<'ui.image', false>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
  };
}

export interface BlocksNote extends Struct.ComponentSchema {
  collectionName: 'components_blocks_notes';
  info: {
    description: 'A small muted note / fine-print line with an optional icon below it (e.g. a reassurance line).';
    displayName: 'Note';
    icon: 'shield';
  };
  attributes: {
    align: Schema.Attribute.Enumeration<['left', 'center']> &
      Schema.Attribute.DefaultTo<'center'>;
    anchorId: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface BlocksQuotes extends Struct.ComponentSchema {
  collectionName: 'components_blocks_quotes';
  info: {
    description: 'A row of numbered quote cards (testimonials).';
    displayName: 'Quotes';
    icon: 'quote';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    items: Schema.Attribute.Component<'quote.item', true>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
  };
}

export interface BlocksRichText extends Struct.ComponentSchema {
  collectionName: 'components_blocks_rich_texts';
  info: {
    description: 'A basic content section (heading + rich text). Seed block to validate the page pipeline.';
    displayName: 'Rich Text';
    icon: 'align-left';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    content: Schema.Attribute.RichText;
    heading: Schema.Attribute.Component<'ui.heading', false>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
  };
}

export interface BlocksSectionHeading extends Struct.ComponentSchema {
  collectionName: 'components_blocks_section_headings';
  info: {
    description: 'Section heading: eyebrow + title with optional supporting body. Left/center alignment; stacked (body below) or split (title left, body right) layout.';
    displayName: 'Section Heading';
    icon: 'layout';
  };
  attributes: {
    align: Schema.Attribute.Enumeration<['left', 'center']> &
      Schema.Attribute.DefaultTo<'left'>;
    anchorId: Schema.Attribute.String;
    badge: Schema.Attribute.String;
    body: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    layout: Schema.Attribute.Enumeration<['stacked', 'split']> &
      Schema.Attribute.DefaultTo<'stacked'>;
    spacing: Schema.Attribute.Component<'ui.spacing', false>;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
    titleSize: Schema.Attribute.Enumeration<
      ['xxl', 'xl', 'l', 'm', 's', 'xs']
    > &
      Schema.Attribute.DefaultTo<'xl'>;
    titleTag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    > &
      Schema.Attribute.DefaultTo<'h2'>;
  };
}

export interface ComparePanel extends Struct.ComponentSchema {
  collectionName: 'components_compare_panels';
  info: {
    description: 'One panel of a Compare block: uppercase caption title, an image (icon row), and list items (one per line).';
    displayName: 'Compare Panel';
    icon: 'layout';
  };
  attributes: {
    image: Schema.Attribute.Component<'ui.image', false>;
    items: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DeflistRow extends Struct.ComponentSchema {
  collectionName: 'components_deflist_rows';
  info: {
    description: 'A row in a Definition List: a term (left) and its description (right).';
    displayName: 'Definition Row';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text;
    term: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GridCard extends Struct.ComponentSchema {
  collectionName: 'components_grid_cards';
  info: {
    description: 'A card inside a Grid block: optional image, title, description, optional badge.';
    displayName: 'Grid Card';
    icon: 'grid';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'ui.image', false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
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

export interface QuoteItem extends Struct.ComponentSchema {
  collectionName: 'components_quote_items';
  info: {
    description: 'A quote card: quote text + attribution. The number (01, 02, \u2026) is auto-generated.';
    displayName: 'Quote Item';
    icon: 'quote';
  };
  attributes: {
    author: Schema.Attribute.String;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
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
    roundness: Schema.Attribute.Enumeration<['default', 'round']> &
      Schema.Attribute.DefaultTo<'default'>;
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
      'bento.item': BentoItem;
      'blocks.bento': BlocksBento;
      'blocks.compare': BlocksCompare;
      'blocks.cta': BlocksCta;
      'blocks.def-list': BlocksDefList;
      'blocks.grid': BlocksGrid;
      'blocks.hero': BlocksHero;
      'blocks.image': BlocksImage;
      'blocks.note': BlocksNote;
      'blocks.quotes': BlocksQuotes;
      'blocks.rich-text': BlocksRichText;
      'blocks.section-heading': BlocksSectionHeading;
      'compare.panel': ComparePanel;
      'deflist.row': DeflistRow;
      'grid.card': GridCard;
      'header.nav-item': HeaderNavItem;
      'quote.item': QuoteItem;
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
