import { useState } from "react";

function CreatePoll({ onCreate }) {

  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("Technology");
  const [options, setOptions] = useState([
    "",
    "",
    "",
    ""
  ]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const validOptions = options.filter(
      (option) => option.trim() !== ""
    );

    if (!question.trim() || validOptions.length < 2) {
      alert("Enter a question and at least two options.");
      return;
    }

    onCreate({
      question,
      category,
      options: validOptions
    });

    setQuestion("");
    setOptions(["", "", "", ""]);
  };

  const updateOption = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  return (
    <section id="create" className="create-section">
      <div className="section-title">
        <span>CREATE</span>
        <h2>Create a New Poll</h2>
        <p>Ask the community and collect opinions.</p>
      </div>

      <form
        className="create-form"
        onSubmit={handleSubmit}
      >

        <label>Poll Question</label>

        <input
          value={question}
          onChange={(event) =>
            setQuestion(event.target.value)
          }
          placeholder="Example: Which framework do you prefer?"
        />

        <label>Category</label>

        <select
          value={category}
          onChange={(event) =>
            setCategory(event.target.value)
          }
        >
          <option>Technology</option>
          <option>Education</option>
          <option>Development</option>
          <option>Projects</option>
          <option>Database</option>
          <option>Other</option>
        </select>

        <label>Options</label>

        {options.map((option, index) => (
          <input
            key={index}
            value={option}
            onChange={(event) =>
              updateOption(index, event.target.value)
            }
            placeholder={`Option ${index + 1}`}
          />
        ))}

        <button type="submit">
          Create Poll
        </button>

      </form>
    </section>
  );
}

export default CreatePoll;
