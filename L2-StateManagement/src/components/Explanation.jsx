const Explanation = () => {
  return (
    <div>
      <p>
        State is data that a component remembers and that can change over time.
        For example, in a counter application, when the user clicks a button,
        the number displayed on the screen increases. The number is state because
        its value changes while the application is running.
      </p>

      <p>
        Why is state important? <br />
        State allows React to respond to user interactions and display updated
        information. Changing an ordinary JavaScript variable does not
        automatically tell React to render the component again.
      </p>

      <p>
        What is the useState Hook? <br />
        useState is a React Hook that lets a component store and update state. It
        returns the current state value and a setter function that updates the
        value and triggers a re-render.
      </p>

      <p>Syntax:</p>
      <pre>

const [state, setState] = useState(initialValue);</pre>

      <p>
        For example: <br />
        const [count, setCount] = useState(0); <br />
        Here: <br />
        'count' stores the current count. <br />
        'setCount' updates the count. <br />
        '0' is the initial count.
      </p>
    </div>
  );
};

export default Explanation;
