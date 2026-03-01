const mathData = {
    "9": {
        "1": {
            chapterName: "Matrices and Determinants",
            exercises: {
                "1.1": {
                    title: "Exercise 1.1",
                    questions: [
                        {
                            qNum: "1",
                            tags: "Punjab Board 2023, 2021",
                            statement: "Find the order of the following matrices:<br>$$ A = \\begin{bmatrix} 2 & 3 \\\\ -5 & 6 \\end{bmatrix} $$",
                            steps: [
                                "<strong>Step 1:</strong> Count the number of rows (horizontal lines of elements).<br>The matrix A has 2 rows. Let $m = 2$.",
                                "<strong>Step 2:</strong> Count the number of columns (vertical lines of elements).<br>The matrix A has 2 columns. Let $n = 2$.",
                                "<strong>Step 3:</strong> Write the order in the format $m \\times n$."
                            ],
                            finalAnswer: "The order of matrix $A$ is 2-by-2 or $2 \\times 2$."
                        },
                        {
                            qNum: "3",
                            tags: "<ion-icon name='star'></ion-icon> Important",
                            tagsColor: "#ef4444",
                            statement: "Find the values of $a, b, c$ and $d$ which satisfy the matrix equation:<br>$$ \\begin{bmatrix} a+c & a+2b \\\\ c-1 & 4d-6 \\end{bmatrix} = \\begin{bmatrix} 0 & -7 \\\\ 3 & 2d \\end{bmatrix} $$",
                            steps: [
                                "By the definition of equal matrices, their corresponding entries are equal. So we can form equations:",
                                "$$ a + c = 0 \\quad \\text{--- (i)} $$<br>$$ a + 2b = -7 \\quad \\text{--- (ii)} $$<br>$$ c - 1 = 3 \\quad \\text{--- (iii)} $$<br>$$ 4d - 6 = 2d \\quad \\text{--- (iv)} $$",
                                "<strong>From eq (iii):</strong><br>$ c - 1 = 3 \\implies c = 3 + 1 \\implies \\mathbf{c = 4} $",
                                "<strong>Put $c = 4$ in eq (i):</strong><br>$ a + 4 = 0 \\implies \\mathbf{a = -4} $",
                                "<strong>Put $a = -4$ in eq (ii):</strong><br>$ -4 + 2b = -7 \\implies 2b = -7 + 4 \\implies 2b = -3 \\implies \\mathbf{b = \\frac{-3}{2} = -1.5} $",
                                "<strong>From eq (iv):</strong><br>$ 4d - 2d = 6 \\implies 2d = 6 \\implies d = \\frac{6}{2} \\implies \\mathbf{d = 3} $"
                            ],
                            finalAnswer: "$a = -4, b = -1.5, c = 4, d = 3$"
                        }
                    ]
                },
                "1.2": {
                    title: "Exercise 1.2",
                    questions: [
                        {
                            qNum: "1",
                            tags: "Basic Concept",
                            statement: "From the following matrices, identify unit matrices, row matrices, column matrices and null matrices.<br>$$ A = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix} $$ <br> $$ B = \\begin{bmatrix} 2 & 3 & 4 \\end{bmatrix} $$",
                            steps: [
                                "<strong>For Matrix A:</strong> All entries of matrix A are zero. Therefore, it is a null matrix.",
                                "<strong>For Matrix B:</strong> Matrix B has only one row. Therefore, it is a row matrix."
                            ],
                            finalAnswer: "$A$ is a null matrix, and $B$ is a row matrix."
                        },
                        {
                            qNum: "3",
                            tags: "",
                            statement: "From the following matrices, identify diagonal, scalar and unit (identity) matrices.<br>$$ A = \\begin{bmatrix} 4 & 0 \\\\ 0 & 4 \\end{bmatrix} $$ <br> $$ C = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} $$",
                            steps: [
                                "<strong>For Matrix A:</strong> All diagonal entries are equal and non-zero, and non-diagonal entries are zero.",
                                "<strong>For Matrix C:</strong> Diagonal entries are 1 and non-diagonal entries are zero."
                            ],
                            finalAnswer: "$A$ is a scalar matrix, and $C$ is a unit/identity matrix."
                        }
                    ]
                }
            }
        },
        "2": {
            chapterName: "Real and Complex Numbers",
            exercises: {
                "2.1": {
                    title: "Exercise 2.1",
                    questions: [
                        {
                            qNum: "1",
                            tags: "Multiple Choice",
                            statement: "Identify whether the following are rational or irrational numbers: <br> (i) $\\sqrt{3}$ <br> (ii) $\\frac{1}{6}$",
                            steps: [
                                "<strong>Part (i):</strong> $\\sqrt{3}$ cannot be expressed as $p/q$ where $p,q$ are integers and $q \\neq 0$. Therefore, it is irrational.",
                                "<strong>Part (ii):</strong> $\\frac{1}{6}$ is in the form of $p/q$. Therefore, it is rational."
                            ],
                            finalAnswer: "$\\sqrt{3}$ is Irrational, $\\frac{1}{6}$ is Rational."
                        }
                    ]
                }
            }
        }
    }
};
