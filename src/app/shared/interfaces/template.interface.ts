export interface Template {
  _id: string;

  template_name: string;

  template_slug: string;

  template_image_url: string;

  template_event_type: string;

  deletedAt?: Date;

  createdAt?: Date;

  updatedAt?: Date;
}
