import { Circle, MoreHorizontal, Plus } from "lucide-react";
import "./OverviewCards.css";

const columns = [
  {
    title: "Today's Schedule",
    tone: "sage",
    tasks: [
      { title: "Plan next week's schedule", due: "Due Dec 25", tags: ["Planning", "Timeblocking"] },
      { title: "Create a simple pricing page draft", due: "Due Dec 25", tags: ["Design", "Pricing"] },
      { title: "Review Q3 financials", due: "Due Dec 26", tags: ["Finance", "Review"] },
      { title: "Client call with Sarah", due: "Due Dec 26", tags: ["Client", "Meeting"] },
    ],
  },
  {
    title: "Active Tasks",
    tone: "clay",
    tasks: [
      { title: "Clean up task labels and board", due: "No due date", tags: ["Admin", "Organization"] },
      { title: "Record 60-sec demo video", due: "No due date", tags: ["Marketing", "Video"] },
      { title: "Draft email sequence", due: "No due date", tags: ["Marketing", "Email"] },
      { title: "Source moodboard references", due: "No due date", tags: ["Design", "Inspiration"] },
    ],
  },
  {
    title: "Creative Incubator",
    tone: "gold",
    tasks: [
      { title: "Finalize onboarding flow", due: "Due Dec 27", tags: ["Planning", "Content"] },
      { title: "Podcast launch idea", due: "No due date", tags: ["Content", "Media"] },
      { title: "AI automation research", due: "No due date", tags: ["Innovation", "Tech"] },
      { title: "Merch store mockups", due: "No due date", tags: ["Design", "Ecommerce"] },
    ],
  },
  {
    title: "Business Leads",
    tone: "blue",
    tasks: [
      { title: "Compile 20 early-access leads", due: "Due Jan 06", tags: ["Leads", "Outreach"] },
      { title: "Send follow-up to warm leads", due: "Due Dec 27", tags: ["Sales", "Follow Up"] },
      { title: "Intro call: Jason M.", due: "No due date", tags: ["Networking", "Meeting"] },
      { title: "Send proposal to TechStart", due: "No due date", tags: ["Sales", "Proposal"] },
    ],
  },
];

function TaskCard({ task, tone }) {
  return (
    <article className="task-card">
      <button className="task-check" aria-label={`Mark ${task.title} complete`} type="button"><Circle size={14} /></button>
      <div className="task-card-content">
        <h3>{task.title}</h3>
        <p>{task.due}</p>
        <div className="task-card-bottom">
          <div className="task-tags">
            {task.tags.map((tag, index) => <span className={`task-tag ${tone} ${index > 0 ? "tag-soft" : ""}`} key={tag}>{tag}</span>)}
          </div>
          <span className="assignee-avatar" aria-label="Assigned to Amjad">A</span>
        </div>
      </div>
      <button className="task-more" aria-label="Task options" type="button"><MoreHorizontal size={15} /></button>
    </article>
  );
}

function OverviewCards() {
  return (
    <section className="task-board" aria-label="Today's task board">
      {columns.map((column) => (
        <section className="task-column" key={column.title}>
          <header className="column-header">
            <div className="column-title-wrap"><span className={`column-indicator ${column.tone}`} /><h2>{column.title}</h2><span className="column-count">{column.tasks.length}</span></div>
            <div className="column-actions"><button aria-label={`Add task to ${column.title}`} type="button"><Plus size={15} /></button><button aria-label={`More options for ${column.title}`} type="button"><MoreHorizontal size={16} /></button></div>
          </header>
          <div className="column-cards">
            {column.tasks.map((task) => <TaskCard key={task.title} task={task} tone={column.tone} />)}
          </div>
          <button className="add-task-button" type="button"><Plus size={14} /> Add a task</button>
        </section>
      ))}
      <div className="new-column"><button type="button"><Plus size={15} /> Add a list</button></div>
    </section>
  );
}

export default OverviewCards;
