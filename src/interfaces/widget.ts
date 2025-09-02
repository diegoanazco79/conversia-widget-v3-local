export interface Agent {
  name: string;
  image_url: string;
}

export interface WidgetConfigProps {
  name?: string;
  description?: string;
  display_mode: "full" | "button" | "custom";

  /* Widget Config */
  agents: Agent[];
  welcome_message?: string;
  require_data_policy_acceptance?: boolean;
  policy_treatment_url?: string;
  chat_description?: string;
  capture_url_parameters?: boolean;

  /* Widget Theme */
  base_color?: string;
  chat_bubble_color?: string;
  show_agent_photo?: boolean;
  text_color?: "black" | "white";

  /* Widget Full Page*/
  caption_welcome_message?: string;
  background_img_url?: string;
  top_questions?: string[];

  /* Widget Button */
  button_position: "bottom-left" | "bottom-right";

  /* Widget Custom*/
  custom_div_max_height?: string;
}

export interface ChatWidgetProps {
  integration_id: string;
  business_id: string;
  config: WidgetConfigProps;
}
