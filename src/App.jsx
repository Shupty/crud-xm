import { useEffect, useState } from "react";
import {
  getDatabase,
  ref,
  set,
  push,
  onValue,
  remove,
  update,
} from "firebase/database";

const App = () => {
  let [writeTask, setWriteTask] = useState("");
  let [readTask, setReadTask] = useState([]);
  let [updateTask, setUpdateTask] = useState(false);
  let [editTask, setEditTask] = useState("");
  let [id, setId] = useState(null);

  const db = getDatabase();

  const handleChange = (e) => {
    setWriteTask(e.target.value);
  };

  // write data

  const handleSubmit = () => {
    set(push(ref(db, "taskList/")), {
      item: writeTask,
    })
      .then(() => {
        console.log("success");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // read data

  useEffect(() => {
    const starCountRef = ref(db, "taskList/");
    onValue(starCountRef, (snapshot) => {
      let array = [];
      snapshot.forEach((item) => {
        array.push({
          ...item.val(),
          id: item.key,
        });
      });
      setReadTask(array);
    });
  }, []);

  // delete data
  const handleDelete = (id) => {
    remove(ref(db, "taskList/" + id));
  };

  // update data
  const handleEdit = (id) => {
    setId(id);
    setUpdateTask(!updateTask);
  };

  const handleUpdate = () => {
    update(ref(db, "taskList/" + id), {
      item: editTask,
    }).then(() => {
      setUpdateTask(!updateTask);
    });
  };

  return (
    <div>
      <>
        {/* component */}
        <div className="h-screen w-full flex items-center justify-center bg-[#B4A6AB] font-sans">
          <div className="bg-white border-2 border-blue-300 rounded shadow-2xl p-6 m-4 w-full lg:w-3/4 lg:max-w-lg text-xl">
            <div className="mb-4">
              <h1 className=" bg-linear-to-r  from-indigo-500 via-purple-500 to-pink-500 text-3xl text-transparent bg-clip-text">My Todo List</h1>
              <div className="flex mt-4">
                <input
                  onChange={handleChange}
                  className="shadow appearance-none border-blue-300 rounded w-full py-2 px-3 mr-4 text-purple-700"
                  placeholder="Add Todo"
                />
                <button
                  onClick={handleSubmit}
                  className=" bg-linear-to-r  from-indigo-500 via-purple-500 to-pink-500 flex-no-shrink p-2 border-2 rounded text-black border-purple-500 hover:text-white"
                >
                  Add
                </button>
              </div>
            </div>
            <div>
              {readTask.map((readItem) => (
                <div className="flex mb-4 items-center text-xl">
                  <p className="w-full text-purple-700">{readItem.item}</p>
                  <button
                    onClick={() => handleEdit(readItem.id)}
                    className="flex-no-shrink p-2 ml-4 mr-2 border-2 rounded hover:text-white text-purple-400 border-purple-400 hover:bg-purple-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(readItem.id)}
                    className="flex-no-shrink p-2 ml-2 border-2 rounded text-purple-400 border-purple-400 hover:text-white hover:bg-purple-500"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* edit modal */}
        {updateTask && (
          <div className="w-full flex items-center justify-center h-screen bg-gray-500/85 absolute top-0 left-0">
            <div className="flex mt-4 w-125 bg-white p-10 rounded-md">
              <input
                onChange={(e) => setEditTask(e.target.value)}
                className="shadow appearance-none border rounded w-full py-2 px-3 mr-4 text-grey-darker"
                placeholder="Update Your Task"
              />

              <button
                onClick={handleUpdate}
                className="flex-no-shrink p-2 border-2 rounded text-teal border-teal hover:text-white hover:bg-teal-300"
              >
                Update
              </button>
              <button
                onClick={() => setUpdateTask(false)}
                className="flex-no-shrink p-2 ml-2 border-2 rounded text-red border-red hover:text-white hover:bg-red-400"
              >
                X
              </button>
            </div>
          </div>
        )}
      </>
    </div>
  );
};

export default App;
