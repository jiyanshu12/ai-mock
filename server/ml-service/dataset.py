# dataset.py

answers_db = {
    "What is middleware?": "Middleware is a function that processes requests and responses in a server.",
    "Explain REST API": "REST API is an architectural style for building web services using HTTP methods.",
    "What is Node.js?": "Node.js is a runtime environment that executes JavaScript on the server side.",
    "What is JVM?": "JVM is Java Virtual Machine that runs Java bytecode.",
    "What is MongoDB?": "MongoDB is a NoSQL database that stores data in JSON-like format.",

    # 🔥 PYTHON
    "What is Python?": "Python is a high-level, interpreted programming language known for its simplicity and readability.",
    "What are Python data types?": "Python data types include int, float, string, list, tuple, dictionary and boolean.",
    "What is a list in Python?": "A list is a mutable collection of elements in Python.",
    "What is a tuple?": "A tuple is an immutable collection of elements.",
    "What is a dictionary?": "A dictionary stores data in key-value pairs.",

    # 🔥 OOP
    "What is OOP?": "Object Oriented Programming is a programming paradigm based on objects and classes.",
    "What is encapsulation?": "Encapsulation is wrapping data and methods into a single unit.",
    "What is inheritance?": "Inheritance allows one class to acquire properties of another class.",
    "What is polymorphism?": "Polymorphism allows methods to behave differently based on input.",
    "What is abstraction?": "Abstraction hides implementation details and shows only functionality.",

    # 🔥 DBMS
    "What is DBMS?": "DBMS is a software used to manage databases.",
    "What is SQL?": "SQL is a language used to manage and query relational databases.",
    "What is normalization?": "Normalization is the process of organizing data to reduce redundancy.",
    "What is primary key?": "Primary key uniquely identifies each record in a table.",
    "What is foreign key?": "Foreign key links one table to another.",

    # 🔥 WEB
    "What is HTML?": "HTML is used to structure web pages.",
    "What is CSS?": "CSS is used for styling web pages.",
    "What is JavaScript?": "JavaScript is used to make web pages interactive.",
    "What is React?": "React is a JavaScript library for building user interfaces.",
    "What is API?": "API allows communication between different software systems.",

    # 🔥 DSA
    "What is an array?": "An array is a collection of elements stored in contiguous memory.",
    "What is a linked list?": "A linked list is a linear data structure with nodes connected by pointers.",
    "What is a stack?": "Stack follows LIFO order.",
    "What is a queue?": "Queue follows FIFO order.",
    "What is recursion?": "Recursion is a function calling itself."
}


keywords_db = {
    "What is middleware?": ["request", "response", "function", "next"],
    "Explain REST API": ["http", "api", "get", "post"],
    "What is Node.js?": ["runtime", "javascript", "server"],
    "What is JVM?": ["java", "bytecode", "virtual"],
    "What is MongoDB?": ["nosql", "database", "json"],

    # PYTHON
    "What is Python?": ["python", "programming", "interpreted", "high", "level"],
    "What are Python data types?": ["int", "float", "string", "list", "tuple", "dictionary"],
    "What is a list in Python?": ["list", "mutable", "collection"],
    "What is a tuple?": ["tuple", "immutable"],
    "What is a dictionary?": ["key", "value", "dictionary"],

    # OOP
    "What is OOP?": ["object", "class", "programming"],
    "What is encapsulation?": ["data", "methods", "wrap"],
    "What is inheritance?": ["class", "parent", "child"],
    "What is polymorphism?": ["different", "behavior"],
    "What is abstraction?": ["hide", "details"],

    # DBMS
    "What is DBMS?": ["database", "manage"],
    "What is SQL?": ["query", "database"],
    "What is normalization?": ["redundancy", "data"],
    "What is primary key?": ["unique", "record"],
    "What is foreign key?": ["relation", "table"],

    # WEB
    "What is HTML?": ["structure", "web"],
    "What is CSS?": ["style", "design"],
    "What is JavaScript?": ["interactive", "web"],
    "What is React?": ["library", "ui"],
    "What is API?": ["communication", "system"],

    # DSA
    "What is an array?": ["collection", "memory"],
    "What is a linked list?": ["nodes", "pointer"],
    "What is a stack?": ["lifo"],
    "What is a queue?": ["fifo"],
    "What is recursion?": ["function", "itself"]
}