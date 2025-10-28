import React from "react";

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4 text-primary">Task Manager</h1>

      <div className="card shadow p-4">
        <form className="mb-3">
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Task Title"
            />
          </div>
          <div className="mb-3">
            <textarea
              className="form-control"
              placeholder="Enter Task Description"
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Add Task
          </button>
        </form>

        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sample Task</td>
              <td>This is an example task.</td>
              <td><span className="badge bg-warning">Pending</span></td>
              <td>
                <button className="btn btn-success btn-sm me-2">Complete</button>
                <button className="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
