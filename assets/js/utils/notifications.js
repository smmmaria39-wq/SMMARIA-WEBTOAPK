import {notify} from "./helpers.js";
export const notifications = {
  success: message => notify(message,"success"),
  error: message => notify(message,"error"),
  info: message => notify(message,"info"),
  confirm: message => window.confirm(message)
};
