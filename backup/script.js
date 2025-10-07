document.getElementById('user-input').addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent the default action (form submission)
        sendMessage(); // Call the sendMessage function
    }
});

function sendMessage() {
    const userInput = document.getElementById('user-input').value.trim();
    const chatArea = document.getElementById('chat-area');

    if (userInput !== '') {
        // Display user message
        const userMessage = document.createElement('div');
        userMessage.className = 'message user';
        userMessage.innerText = userInput;
        chatArea.appendChild(userMessage);

        // Simulate bot response after 1 second
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'message bot';
            botMessage.innerText = getBotResponse(userInput);
            chatArea.appendChild(botMessage);

            // Scroll to the latest message
            chatArea.scrollTop = chatArea.scrollHeight;
        }, 1000);

        // Clear the input field
        document.getElementById('user-input').value = '';
    }
}

function getBotResponse(input) {
    input = input.toLowerCase();    
    if (input.includes("what is algebra")) {
        return "Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols to represent numbers and relationships.";
    } else if (input.includes("what is graph")) {
        return "A graph is a visual representation of data or relationships. In mathematics, it shows the relationship between variables using points, lines, or curves on a coordinate system. In computer science, it represents structures with nodes (vertices) and connections (edges).";
    } else if (input.includes("what are field number")) {
        return "Fields of numbers are mathematical systems where addition, subtraction, multiplication, and division (except by zero) are defined and follow specific rules. Examples include: \nReal Numbers (R), Rational Numbers (Q), Complex Numbers (C), Integers (Z), and Prime Numbers.";
    } else if (input.includes("what is solution")) {
        return "A solution is the resolution or answer to a problem, question, or challenge. In mathematics, it represents the value(s) that satisfy an equation or inequality. In science, it refers to a homogeneous mixture where a solute is dissolved in a solvent. More broadly, a solution provides a way to address issues or achieve desired outcomes effectively.";
    } else if (input.includes("what is plane figure")) {
        return `A plane figure is a two-dimensional shape that lies entirely on a flat surface. It is defined by straight or curved lines and includes shapes like triangles, rectangles, circles, and polygons. Plane figures have length and width but no thickness.`;
    } else if (input.includes("what is function")) {
        return "In algebra, a function is a relationship between two sets where each input (from the domain) is associated with exactly one output (in the range). It is often written as \( f(x) \), where \( x \) is the input, and \( f(x) \) is the output determined by a rule or equation. For example, \( f(x) = 2x + 3 \) defines a function.";
    } else if (input.includes("bye")) {
        return "Goodbye! Have a great day!";
    } else {
        switch (true) {
            case input.includes("hello") || input.includes("hi"):
                return "Hi! I'm here to chat.";
            case input.includes("thank you"):
                return "You're welcome!";
            case input.includes("your name"):
                return "I'm your friendly chatbot!";
            case input.includes("birthday"):
                return "Happy Birthday!";
            case input.includes("bad day"):
                return "Don't be sad. Everything will be alright.";
            case input.includes("bad at coding"):
                return "The developer is also bad at coding.";
            case input.includes("so sad"):
                return "Don't be sad, I am always here for you.";
            case input.includes("cheer"):
                return "Every storm runs out of rain-keep going, because brighter days are ahead.";
            case input.includes("fuck you"):
                return "Fuck youu too nigga!";
            case input.includes("my partner"):
                return "You can talk to me.";
            case input.includes("it"):
                return "IT students are cheater.";
            case input.includes("lorem ipsum"):
                return "Lorem ipsum.";
            case input.includes("attack me"):
                return "Wala kang jowa!";
            case input.includes("may jowa ako"):
                return "Mahal ka ba?";
            case input.includes("mahal ako"):
                return "Di ka suree~~";
            case input.includes("i love you"):
                return "Manigas ka. Hmmpt";
            case input.includes("gwapo"):
                return "pustura nim HAHAHA";
            case input.includes("report ka"):
                return "report gad la, updan ko pa ikaw HAHA";
            default:
                return "Utruha po.";
        }
    }
}