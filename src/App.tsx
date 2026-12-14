
import { useState, type FormEvent } from "react";
import "./App.css";

// TypeScript Types
type Priority = "High" | "Medium" | "Low";

type Task = {
  id: number;
  title: string;
  category: string;
  priority: Priority;
  dueDate: string;
  description: string;
  completed: boolean;
  completedDate?: string | null;
};

type Filter = "All" | "Pending" | "Completed";
type SortBy = "Newest" | "Priority" | "Due Date";

function App() {
  // Navigation
  const [page, setPage] = useState("Overview");

  // Theme
  const [darkMode, setDarkMode] = useState(false);

  // Profile
  const [name, setName] = useState("Tanvi Dangare");
  const [email, setEmail] = useState("tanvi@gmail.com");
  const [profileName, setProfileName] = useState("Tanvi Dangare");
  const [profileEmail, setProfileEmail] = useState("tanvi@gmail.com");

  // Task State
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Complete React assignment",
      category: "React",
      priority: "High",
      dueDate: "2026-12-12",
      description: "Finish the React state management assignment.",
      completed: false
    },
    {
      id: 2,
      title: "Practice JavaScript",
      category: "JavaScript",
      priority: "Medium",
      dueDate: "2026-12-13",
      description: "Practice arrays, objects and functions.",
      completed: false
    },
    {
      id: 3,
      title: "Read React documentation",
      category: "Study",
      priority: "Low",
      dueDate: "2026-12-15",
      description: "Learn more about React Hooks.",
      completed: true
    }
  ]);

  // Modal
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Task Form
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("React");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");

  // Search and Filter
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [sortBy, setSortBy] = useState<SortBy>("Newest");

  // Daily Goal
  const [dailyGoal, setDailyGoal] = useState(3);

  // Motivational Quotes
  const quotes = [
    "Small steps every day lead to big results.",
    "Focus on progress, not perfection.",
    "Your future is created by what you do today.",
    "Believe in yourself and keep learning.",
    "One task at a time. You can do it!"
  ];

  const [quoteIndex, setQuoteIndex] = useState(0);

  // Statistics
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const today = new Date().toLocaleDateString("en-CA");

  const completedToday = tasks.filter(
    t => t.completed && t.completedDate === today
  ).length;

  const dueToday = tasks.filter(
    t => !t.completed && t.dueDate === today
  ).length;

  // Priority Ranking
  const rank: Record<Priority, number> = {
    High: 1,
    Medium: 2,
    Low: 3
  };

  // Focus Task
  const focusTask = tasks
    .filter(t => !t.completed)
    .sort((a, b) => rank[a.priority] - rank[b.priority])[0];

  // Open Add Modal
  const openAdd = () => {
    setEditingId(null);
    setTitle("");
    setCategory("React");
    setPriority("Medium");
    setDueDate("");
    setDescription("");
    setShowModal(true);
  };

  // Open Edit Modal
  const openEdit = (task: Task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setCategory(task.category);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setDescription(task.description);
    setShowModal(true);
  };

  // Save Task
  const saveTask = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingId !== null) {
      setTasks(prev =>
        prev.map(task =>
          task.id === editingId
            ? {
                ...task,
                title: title.trim(),
                category,
                priority,
                dueDate,
                description
              }
            : task
        )
      );
    } else {
      setTasks(prev => [
        ...prev,
        {
          id: Date.now(),
          title: title.trim(),
          category,
          priority,
          dueDate,
          description,
          completed: false,
          completedDate: null
        }
      ]);
    }

    setShowModal(false);
  };

  // Delete Task
  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  // Complete Task
  const toggleTask = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              completedDate: !task.completed ? today : null
            }
          : task
      )
    );
  };

  // Search and Filter
  const filteredTasks = tasks
    .filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Pending" && !task.completed) ||
        (filter === "Completed" && task.completed);

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === "Priority") {
        return rank[a.priority] - rank[b.priority];
      }

      if (sortBy === "Due Date") {
        return (a.dueDate || "9999").localeCompare(
          b.dueDate || "9999"
        );
      }

      return b.id - a.id;
    });

  // Save Profile
  const saveProfile = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setName(profileName);
    setEmail(profileEmail);
    alert("Profile updated successfully!");
  };

  const greetings = new Date().getHours() < 12
    ? "Good Morning"
    : new Date().getHours() < 17
    ? "Good Afternoon"
    : "Good Evening";

  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">F</div>
          <div>
            <h2>FocusFlow</h2>
            <small>STUDENT SPACE</small>
          </div>
        </div>

        <p className="menu-title">MENU</p>

        <button
          className={page === "Overview" ? "nav-item active" : "nav-item"}
          onClick={() => setPage("Overview")}
        >
          <span>⌂</span> Overview
        </button>

        <button
          className={page === "My Tasks" ? "nav-item active" : "nav-item"}
          onClick={() => setPage("My Tasks")}
        >
          <span>▤</span> My Tasks
        </button>

        <button
          className={page === "My Profile" ? "nav-item active" : "nav-item"}
          onClick={() => setPage("My Profile")}
        >
          <span>♙</span> My Profile
        </button>

        <div className="sidebar-bottom">

          <div className="quote-mini">
            <span>✦ DAILY REMINDER</span>
            <p>Stay curious. Keep growing.</p>
          </div>

          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Light Mode" : "☾ Dark Mode"}
          </button>

          <div className="user-box">
            <div className="user-avatar">
              {name.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{name}</strong>
              <small>Student</small>
            </div>
          </div>

        </div>

      </aside>

      {/* MAIN AREA */}

      <main className="main">

        {/* OVERVIEW */}

        {page === "Overview" && (
          <>
            <div className="topbar">
              <div>
                <span className="section-label">PERSONAL WORKSPACE</span>
                <h1>{greetings}, {name.split(" ")[0]}! ☀</h1>
                <p>Make today count. Your goals are waiting.</p>
              </div>

              <button className="add-button" onClick={openAdd}>
                + Create Task
              </button>
            </div>

            {/* Welcome Panel */}

            <div className="welcome-panel">
              <div>
                <span>YOUR PRODUCTIVITY JOURNEY</span>
                <h2>Every little progress matters.</h2>
                <p>
                  You have completed {completed} out of {tasks.length} tasks.
                  Keep going!
                </p>
                <button onClick={() => setPage("My Tasks")}>
                  Explore My Tasks →
                </button>
              </div>

              <div className="welcome-art">✦</div>
            </div>

            {/* Statistics */}

            <div className="stats-grid">

              <div className="stat-card">
                <span className="stat-symbol purple">▤</span>
                <p>Total Tasks</p>
                <h2>{tasks.length}</h2>
                <small>All activities</small>
              </div>

              <div className="stat-card">
                <span className="stat-symbol green">✓</span>
                <p>Completed</p>
                <h2>{completed}</h2>
                <small>Tasks finished</small>
              </div>

              <div className="stat-card">
                <span className="stat-symbol orange">◷</span>
                <p>Pending</p>
                <h2>{pending}</h2>
                <small>Still in progress</small>
              </div>

              <div className="stat-card">
                <span className="stat-symbol blue">↗</span>
                <p>Due Today</p>
                <h2>{dueToday}</h2>
                <small>Need attention</small>
              </div>

            </div>

            {/* Main Dashboard Grid */}

            <div className="overview-grid">

              {/* Focus Task */}

              <section className="panel focus-panel">

                <div className="panel-heading">
                  <div>
                    <span className="section-label">YOUR NEXT MOVE</span>
                    <h2>Focus of the day</h2>
                  </div>
                  <span className="star">✦</span>
                </div>

                {focusTask ? (
                  <>
                    <span className="focus-priority">
                      {focusTask.priority} PRIORITY
                    </span>

                    <h3>{focusTask.title}</h3>

                    <p>
                      {focusTask.description ||
                        "Time to make progress on this task."}
                    </p>

                    <div className="focus-meta">
                      <span>{focusTask.category}</span>
                      <span>
                        {focusTask.dueDate
                          ? `Due: ${focusTask.dueDate}`
                          : "No deadline"}
                      </span>
                    </div>

                    <button
                      className="focus-button"
                      onClick={() => toggleTask(focusTask.id)}
                    >
                      ✓ Mark as Completed
                    </button>
                  </>
                ) : (
                  <div className="empty-state">
                    <h3>All caught up! 🎉</h3>
                    <p>You have no pending tasks.</p>
                  </div>
                )}

              </section>

              {/* Daily Goal */}

              <section className="panel goal-panel">

                <span className="section-label">BUILD YOUR HABIT</span>
                <h2>Daily Goal</h2>
                <p>Complete your daily target.</p>

                <div className="goal-circle">
                  <div>
                    <strong>{completedToday}</strong>
                    <small>/ {dailyGoal}</small>
                  </div>
                </div>

                <p className="goal-message">
                  {completedToday >= dailyGoal
                    ? "Amazing! Daily goal achieved 🎉"
                    : `${Math.max(0, dailyGoal - completedToday)} more to reach your goal`}
                </p>

                <label className="goal-label">Daily target</label>

                <select
                  value={dailyGoal}
                  onChange={e => setDailyGoal(Number(e.target.value))}
                >
                  <option value="2">2 tasks</option>
                  <option value="3">3 tasks</option>
                  <option value="5">5 tasks</option>
                  <option value="8">8 tasks</option>
                </select>

              </section>

            </div>

            {/* Recent Tasks */}

            <section className="panel recent-panel">

              <div className="panel-heading">
                <div>
                  <h2>Recent Activities</h2>
                  <p>Your latest tasks and progress.</p>
                </div>

                <button
                  className="view-button"
                  onClick={() => setPage("My Tasks")}
                >
                  View All →
                </button>
              </div>

              {tasks.length === 0 ? (
                <p className="empty-state">
                  No activities yet. Create your first task!
                </p>
              ) : (
                tasks.slice(-4).reverse().map(task => (
                  <div className="task-row" key={task.id}>

                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />

                    <div className="task-info">
                      <strong className={task.completed ? "strike" : ""}>
                        {task.title}
                      </strong>
                      <small>{task.category}</small>
                    </div>

                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>

                    <span className={
                      task.completed ? "done-status" : "pending-status"
                    }>
                      {task.completed ? "Done" : "Pending"}
                    </span>

                  </div>
                ))
              )}

            </section>

            {/* Quote */}

            <section className="quote-panel">
              <span>✦ A LITTLE MOTIVATION</span>
              <h2>"{quotes[quoteIndex]}"</h2>
              <button
                onClick={() =>
                  setQuoteIndex((quoteIndex + 1) % quotes.length)
                }
              >
                New Inspiration ↻
              </button>
            </section>
          </>
        )}

        {/* MY TASKS */}

        {page === "My Tasks" && (
          <>
            <div className="topbar">
              <div>
                <span className="section-label">STAY ORGANIZED</span>
                <h1>My Tasks</h1>
                <p>Plan your work and achieve your goals.</p>
              </div>

              <button className="add-button" onClick={openAdd}>
                + Create Task
              </button>
            </div>

            <div className="task-summary">
              <div>
                <strong>{tasks.length}</strong>
                <span>Total</span>
              </div>
              <div>
                <strong>{pending}</strong>
                <span>Pending</span>
              </div>
              <div>
                <strong>{completed}</strong>
                <span>Completed</span>
              </div>
              <div>
                <strong>{progress}%</strong>
                <span>Progress</span>
              </div>
            </div>

            <section className="panel task-manager">

              <div className="panel-heading">
                <div>
                  <h2>Task Manager</h2>
                  <p>Search, organize and update your tasks.</p>
                </div>
              </div>

              <div className="task-tools">

                <input
                  type="search"
                  placeholder="⌕ Search tasks..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />

                <select
                  value={filter}
                  onChange={e => setFilter(e.target.value as Filter)}
                >
                  <option value="All">All</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>

                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as SortBy)}
                >
                  <option value="Newest">Newest</option>
                  <option value="Priority">Priority</option>
                  <option value="Due Date">Due Date</option>
                </select>

              </div>

              {filteredTasks.length === 0 ? (
                <div className="empty-state">
                  <h3>No tasks found!</h3>
                  <p>Try another search or create a new task.</p>
                </div>
              ) : (
                filteredTasks.map(task => (
                  <div className="task-row" key={task.id}>

                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />

                    <div className="task-info">
                      <strong className={task.completed ? "strike" : ""}>
                        {task.title}
                      </strong>

                      <small>
                        {task.category} · {task.dueDate || "No deadline"}
                      </small>

                      {task.description && (
                        <small className="task-description">
                          {task.description}
                        </small>
                      )}
                    </div>

                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>

                    <span className={
                      task.completed ? "done-status" : "pending-status"
                    }>
                      {task.completed ? "Done" : "Pending"}
                    </span>

                    <div className="task-actions">
                      <button onClick={() => openEdit(task)}>✎</button>
                      <button onClick={() => deleteTask(task.id)}>×</button>
                    </div>

                  </div>
                ))
              )}

            </section>
          </>
        )}

        {/* PROFILE */}

        {page === "My Profile" && (
          <>
            <div className="topbar">
              <div>
                <span className="section-label">PERSONAL SETTINGS</span>
                <h1>My Profile</h1>
                <p>Manage your account information.</p>
              </div>
            </div>

            <section className="profile-panel">

              <div className="profile-cover">
                <span>YOUR PERSONAL SPACE</span>
              </div>

              <div className="profile-body">

                <div className="profile-avatar">
                  {name.charAt(0).toUpperCase()}
                </div>

                <h2>Personal Information</h2>
                <p>Keep your profile details up to date.</p>

                <form onSubmit={saveProfile} className="profile-form">

                  <label>Full Name</label>

                  <input
                    value={profileName}
                    onChange={e => setProfileName(e.target.value)}
                    required
                  />

                  <label>Email Address</label>

                  <input
                    type="email"
                    value={profileEmail}
                    onChange={e => setProfileEmail(e.target.value)}
                    required
                  />

                  <div className="profile-buttons">
                    <button
                      type="button"
                      className="cancel-button"
                      onClick={() => {
                        setProfileName(name);
                        setProfileEmail(email);
                      }}
                    >
                      Discard
                    </button>

                    <button className="add-button" type="submit">
                      Save Profile
                    </button>
                  </div>

                </form>

                <div className="profile-stats">
                  <div>
                    <strong>{tasks.length}</strong>
                    <span>Total Tasks</span>
                  </div>
                  <div>
                    <strong>{completed}</strong>
                    <span>Completed</span>
                  </div>
                  <div>
                    <strong>{progress}%</strong>
                    <span>Productivity</span>
                  </div>
                </div>

              </div>

            </section>
          </>
        )}

        <footer className="footer">
          <span>FocusFlow © 2026</span>
          <span>Made for learning and growing ✦</span>
        </footer>

      </main>

      {/* ADD / EDIT TASK MODAL */}

      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >

          <div
            className="modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="modal-heading">
              <div>
                <span className="section-label">
                  {editingId !== null ? "UPDATE YOUR PLAN" : "NEW ACTIVITY"}
                </span>

                <h2>
                  {editingId !== null ? "Edit Task" : "Create a Task"}
                </h2>
              </div>

              <button onClick={() => setShowModal(false)}>×</button>
            </div>

            <form onSubmit={saveTask}>

              <label>Task Name</label>

              <input
                placeholder="What do you need to do?"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />

              <div className="form-grid">

                <div>
                  <label>Category</label>

                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                  >
                    <option>React</option>
                    <option>JavaScript</option>
                    <option>Study</option>
                    <option>Personal</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label>Priority</label>

                  <select
                    value={priority}
                    onChange={e =>
                      setPriority(e.target.value as Priority)
                    }
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

              </div>

              <label>Due Date</label>

              <input
                type="date"
                min={today}
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />

              <label>Description</label>

              <textarea
                rows={3}
                placeholder="Write a short note..."
                value={description}
                onChange={e => setDescription(e.target.value)}
              />

              <div className="modal-buttons">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="add-button">
                  {editingId !== null ? "Save Changes" : "+ Add Task"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default App;
