<?php
session_start();
if (!isset($_SESSION['logged_in']) || !$_SESSION['logged_in']) {
    header('Location: ../signin.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <link rel="icon" href="logo.jpg" type="image/jpg">
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background-color: #0b0f24;
            color: #fff;
        }

        header, footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px;
            background-color: #1a1f38;
        }

        header nav a, footer a {
            color: #fff;
            margin: 0 15px;
            text-decoration: none;
        }

        header nav a:hover, footer a:hover {
            color: #00d4ff;
        }

        .dashboard {
            padding: 20px;
            text-align: center;
        }

        .dashboard h1 {
            color: #00d4ff;
            margin-bottom: 20px;
        }

        .dashboard .cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }

        .card {
            background-color: #1a1f38;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            text-align: left;
        }

        .card h2 {
            margin: 0 0 10px;
            color: #00d4ff;
        }

        .card p {
            margin: 0 0 10px;
        }

        .card .progress {
            margin-top: 10px;
            color: #fff;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <div>APEX - A Student Learning Hub</div>
        <nav>
            <a href="../interface.php">Home</a>
            <a href="myclasses.php" style="color: #00d4ff;">My Classes</a>
            <a href="../backup/chatbot.php">Ask AI</a>
            <a href="../logout.php">Sign out</a>
        </nav>
    </header>

    <!-- Dashboard Content -->
    <div class="dashboard">
        <h1>Welcome to Your Dashboard</h1>
        <div class="cards">
            <div class="card">
                <h2>Class 1: Algebra</h2>
                <p>Learn the fundamentals of algebra.</p>
                <div class="progress">Completion: 70%</div>
            </div>
            <div class="card">
                <h2>Class 2: Trigonometry</h2>
                <p>Explore the world of angles and triangles.</p>
                <div class="progress">Completion: 50%</div>
            </div>
            <div class="card">
                <h2>Class 3: Binary</h2>
                <p>Understand the basics of binary systems.</p>
                <div class="progress">Completion: 80%</div>
            </div>
            <div class="card">
                <h2>Class 4: Platform Technologies</h2>
                <p>Delve into modern platform technologies.</p>
                <div class="progress">Completion: 60%</div>
            </div>
            <div class="card">
                <h2>Class 5: Purposive Communication</h2>
                <p>Enhance your communication skills.</p>
                <div class="progress">Completion: 90%</div>
            </div>
            <div class="card">
                <h2>Class 6: Understanding the Self</h2>
                <p>Gain insights into personal development.</p>
                <div class="progress">Completion: 40%</div>
            </div>
            <div class="card">
                <h2>Class 7: Mathematics in Modern World</h2>
                <p>Discover the role of mathematics today.</p>
                <div class="progress">Completion: 75%</div>
            </div>
            <div class="card">
                <h2>Class 8: Disaster Risk Reduction (DRR)</h2>
                <p>Learn strategies for risk reduction and resilience.</p>
                <div class="progress">Completion: 85%</div>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer>
        <a href="myclasses.php">Go back</a>
        <a href="about2.html">Developers</a>
    </footer>
</body>
</html>
