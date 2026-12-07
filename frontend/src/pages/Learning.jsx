
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const topicContent = {
  Java: {
    Introduction: {
      description: "Java is an object-oriented programming language.",
      example: "Java is used to build applications, backend systems and Android apps."
    },

    "Important Concepts": {
      description: "Java includes OOP, classes, objects, inheritance and polymorphism.",
      example: "A class is a blueprint used to create objects."
    },

    "Practical Examples": {
      description: "Practice Java concepts using real coding examples.",
      example: "Create a Student class with name and age properties."
    },

    "Practice Questions": {
      description: "Test your Java programming knowledge.",
      example: "What is the difference between a class and an object?"
    }
  }
};

function getContent(topic, concept) {
  const content = topicContent[topic]?.[concept];

  if (content) {
    return {
      title: `${concept} of ${topic}`,
      description: content.description,
      example: content.example
    };
  }

  return {
    title: `${concept} of ${topic}`,
    description: `Content for ${concept} is coming soon.`,
    example: "We will add practical examples soon."
  };
}
// Learning content
/*const learningContent = {
  Introduction: {
    title: "Introduction",
    description: "Learn the basic introduction of your topic.",
    example: "Start by understanding what this topic means."
  },

  "Important Concepts": {
    title: "Important Concepts",
    description: "Understand the key concepts step by step.",
    example: "Explore the important building blocks of this topic."
  },

  "Practical Examples": {
    title: "Practical Examples",
    description: "Learn how this topic works in real situations.",
    example: "Practice with simple real-world examples."
  },

  "Practice Questions": {
    title: "Practice Questions",
    description: "Test your understanding of this topic.",
    example: "Try solving questions based on what you learned."
  }
};*/

function Learning() {
  const location = useLocation();
  const navigate = useNavigate();

  const topic = location.state?.topic || "No topic selected";

  const [selectedConcept, setSelectedConcept] = useState("");
  const [completedConcepts, setCompletedConcepts] = useState(() => {
  const savedProgress = localStorage.getItem("completedConcepts");
console.log(savedProgress);
  return savedProgress ? JSON.parse(savedProgress) : [];
});

useEffect(() => {
  localStorage.setItem(
    "completedConcepts",
    JSON.stringify(completedConcepts)
  );
}, [completedConcepts]);

const [backendData, setBackendData] = useState(null);

useEffect(() => {
  fetch("http://localhost:5000/api/learn")
    .then((response) => response.json())
    .then((data) => {
      setBackendData(data);
    })
    .catch((error) => {
      console.log("Error:", error);
    });
}, []);

  const concepts = [
    "Introduction",
    "Important Concepts",
    "Practical Examples",
    "Practice Questions"
  ];

  const currentIndex = concepts.indexOf(selectedConcept);

  function handlePrevious() {
    if (currentIndex > 0) {
      setSelectedConcept(concepts[currentIndex - 1]);
    }
  }

  function handleNext() {
    if (currentIndex < concepts.length - 1) {
      setSelectedConcept(concepts[currentIndex + 1]);
    }
  }

  function handleComplete(concept) {
  if (completedConcepts.includes(concept)) {
    setCompletedConcepts(
      completedConcepts.filter(item => item !== concept)
    );
  } else {
    setCompletedConcepts([...completedConcepts, concept]);
  }
}

const progress = Math.round(
  (completedConcepts.length / concepts.length) * 100
);

const currentContent = getContent(topic, selectedConcept);

async function sendTopicToBackend() {
  try {
    const response = await fetch("http://localhost:5000/api/learn", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        topic: topic
      })
    });

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}



  return (
    
    <div className="learning-page">
<div>
  <h2>Backend Response</h2>

  {backendData && (
    <div>
      <p>{backendData.message}</p>
      <p>Topic: {backendData.topic}</p>
    </div>
  )}
<button onClick={sendTopicToBackend}>
  Send Topic to Backend
</button>

</div>

      {/* Navbar */}
      <nav className="learning-navbar">
        <h2>🧠 FlowMind AI</h2>

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </nav>

      {/* Header */}
      <section className="learning-header">
        <p>YOUR LEARNING JOURNEY</p>
        <h1>{topic} Learning Path</h1>
        <p>Learn step by step with FlowMind AI.</p>
      </section>

      {/* Learning Cards */}
      <section className="learning-content">

        <h2>What you will learn</h2>

        <div className="progress-section">
  <h3>Your Progress: {progress}%</h3>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${progress}%` }}
    ></div>
  </div>

  <p>
    {completedConcepts.length} of {concepts.length} concepts completed
  </p>
</div>

        <div className="learning-cards">

          {concepts.map((concept, index) => (
            <div
              className={`learning-card ${
                selectedConcept === concept ? "selected" : ""
              }`}
              key={index}
              onClick={() => setSelectedConcept(concept)}
            >
              <h3>{index + 1}. {concept}</h3>
              <p>Learn {concept} of {topic}.</p>
              <label>
  <input
    type="checkbox"
    checked={completedConcepts.includes(concept)}
    onChange={() => handleComplete(concept)}
  />
  Mark as completed
</label>
            </div>
          ))}

        </div>

        {/* Selected Concept Details */}
        {selectedConcept && (
          
          <div className="learning-card">

           <h2>{currentContent.title}</h2>

            <p>{currentContent.description}</p>

            <h3>Example</h3>

          <p>{currentContent.example}</p>

            {/* Previous and Next Buttons */}
            <div className="concept-navigation">

              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
              >
                Previous
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex === concepts.length - 1}
              >
                Next
              </button>

            </div>

          </div>
        )}

      </section>

    </div>
  );
}

export default Learning;
