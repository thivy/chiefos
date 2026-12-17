import { CalendarIcon, MailIcon, VideoIcon } from "../../components/icons";

export const FACTORS = [
  {
    name: "Impact",
    weight: 30,
    description: "What it costs the business if this is missed",
    barClass: "fill-card-sage",
  },
  {
    name: "Action",
    weight: 25,
    description: "What you personally owe, right now",
    barClass: "fill-card-lemon",
  },
  {
    name: "Urgency",
    weight: 20,
    description: "What actually happens if it waits",
    barClass: "fill-card-lilac",
  },
  {
    name: "Risk",
    weight: 15,
    description: "The exposure or dependency behind it",
    barClass: "fill-card-sand",
  },
  {
    name: "Stakeholder",
    weight: 10,
    description: "How closely the person is tied to the outcome",
    barClass: "fill-card-sky",
  },
];

export const LABEL_GROUPS = [
  { source: "Email and chat", Icon: MailIcon, labels: ["Important", "To Do", "Waiting"] },
  {
    source: "Calendar",
    Icon: CalendarIcon,
    labels: ["Conflicts", "Preparation", "Priority Meetings", "Optional"],
  },
  { source: "Meeting recaps", Icon: VideoIcon, labels: ["To Do", "Waiting", "Decision"] },
];
