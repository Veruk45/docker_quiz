/*var quiz = {
        "JS": [
            {
                "id": 1,
                "question": "Is it true that we can only run one process per container? (select which sentences are true)",
                "options": [
                    {"a": "We cannot execute more than one process per container. This is a limitation.;"},
                    {"b": "We can run more than one process per container, but it is not recommended.;"},
                    {"c": "We will only run one process per container to follow microservices logic."},
                    {"d": "All of the above sentences are false.;"}
                ],
                "answer": "&lt;script&gt;", // Define the correct answer
                "score": "" // Initialize score for each question
            },
            {
                "id": 2,
                "question": "Where is the correct place to insert a JavaScript?",
                "options": [
                {
                "a": "The &lt;head&gt; section",
                "b": "The &lt;body&gt; section",
                "c": "Both the &lt;head&gt; section and the &lt;body&gt; section are correct"
                }
                ],
                "answer": "Both the &lt;head&gt; section and the &lt;body&gt; section are correct",
                "score": 0,
                "status": ""
            }
        ]
    }*/
var quizApp = function(quiz) {
    this.score = 0;
    this.qno = 1;
    this.currentque = 0;
    var totalque = quiz.JS.length;

    this.displayQuiz = function(cque) {
        this.currentque = cque;
        if (this.currentque < totalque) {
            $("#tque").html(totalque);
            $("#previous").attr("disabled", false);
            $("#next").attr("disabled", false);
            $("#qid").html(quiz.JS[this.currentque].id + '.');
            $("#question").html(quiz.JS[this.currentque].question);
            $("#question-options").html("");
            for (var i = 0; i < quiz.JS[this.currentque].options.length; i++) {
                var option = quiz.JS[this.currentque].options[i];
                for (var key in option) {
                    $("#question-options").append(
                        "<div class='form-check option-block'>" +
                        "<label class='form-check-label'>" +
                        "<input type='checkbox' class='form-check-input' name='option' id='q" + key + i + "' value='" + option[key] + "'>" +
                        "<span id='optionval'>" + option[key] + "</span>" +
                        "</label>" +
                        "</div>"
                    );
                }
            }
        }
        if (this.currentque <= 0) {
            $("#previous").attr("disabled", true);
        }
        if (this.currentque >= totalque) {
            $('#next').attr('disabled', true);
            for (var i = 0; i < totalque; i++) {
                this.score = this.score + quiz.JS[i].score;
            }
            return this.showResult(this.score);
        }
    }

    this.showResult = function(scr) {
        $("#result").addClass('result');
        $("#result").html("<h1 class='res-header'>Total Score: &nbsp;" + scr + '/' + totalque + "</h1>");
        for (var j = 0; j < totalque; j++) {
            var res;
            if (quiz.JS[j].score === 0) {
                res = '<span class="wrong">' + quiz.JS[j].score + '</span><i class="fa fa-remove c-wrong"></i>';
            } else {
                res = '<span class="correct">' + quiz.JS[j].score + '</span><i class="fa fa-check c-correct"></i>';
            }
            $("#result").append(
                '<div class="result-question"><span>Q ' + quiz.JS[j].id + '</span> &nbsp;' + quiz.JS[j].question + '</div>' +
                '<div><b>Correct answer:</b> &nbsp;' + quiz.JS[j].answer + '</div>' +
                '<div><b>Your answer:</b> &nbsp;' + (quiz.JS[j].userAnswer || 'No answer') + '</div>' +
                '<div class="last-row"><b>Score:</b> &nbsp;' + res +
                '</div>'
            );
        }
    }

    this.checkAnswer = function(options) {
        var correctAnswer = quiz.JS[this.currentque].answer;
        var score = 0;

        for (var i = 0; i < options.length; i++) {
            var option = options[i].replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); 

            /*if (option === correctAnswer) {
                score = 1; // Correct answer found
            
            }
            else {
                score = 0; // At least one wrong option selected
                break; // No need to continue checking
            }*/
            if (correctAnswer.indexOf(option) !== -1) {
                score++; // Increment score for each correct answer
            } else {
                score= 0;
            }
        }
        quiz.JS[this.currentque].score = score;
        quiz.JS[this.currentque].status = score === 1 ? "correct" : "wrong";
        quiz.JS[this.currentque].userAnswer = options.join(", ");
    }

    this.changeQuestion = function(cque) {
        this.currentque = this.currentque + cque;
        this.displayQuiz(this.currentque);
    }
}

fetch('question.json')
    .then(response => response.json())
    .then(data => {
        var jsq = new quizApp(data);
        var selectedopt = [];

        $(document).ready(function() {
            jsq.displayQuiz(0);

            $('#question-options').on('change', 'input[type=checkbox][name=option]', function(e) {
                var isChecked = $(this).prop("checked");
                var optionValue = $(this).val();

                if (isChecked) {
                    selectedopt.push(optionValue);
                } else {
                    var index = selectedopt.indexOf(optionValue);
                    if (index > -1) {
                        selectedopt.splice(index, 1);
                    }
                }
            });
        });

        $('#next').click(function(e) {
            e.preventDefault();
            jsq.checkAnswer(selectedopt);
            selectedopt = []; // Reset selected options for the next question
            jsq.changeQuestion(1);
        });

        $('#previous').click(function(e) {
            e.preventDefault();
            selectedopt = [];
            jsq.changeQuestion(-1);
        });
    })
    .catch(error => console.error('Error loading quiz:', error));

    //Music
    const soundIcon = document.getElementById('soundIcon');
    const audio = document.getElementById('audio');
    
    soundIcon.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            soundIcon.innerHTML = '<i class="fas fa-volume-up"></i>';
        } else {
            audio.pause();
            soundIcon.innerHTML = '<i class="fas fa-volume-mute"></i>';
        }
    });
    
    
   /* document.addEventListener('DOMContentLoaded', function() {
      const loadingElement = document.getElementById('loading');
      const containerElement = document.querySelector('.container');
    
      // Show loading element
      loadingElement.style.display = 'flex';
    
      // Simulate loading delay (you can replace this with actual loading logic)
      setTimeout(function() {
        // Hide loading element and show quiz content
        loadingElement.style.display = 'none';
        containerElement.style.display = 'block';
      }, 2000); // 2000 milliseconds (2 seconds) delay for demonstration
    });*/

    document.addEventListener("DOMContentLoaded", function() {
        var audio = document.getElementById('audio');
        var sources = audio.getElementsByTagName('source');
        var currentSourceIndex = 0;

        audio.addEventListener('ended', function() {
            currentSourceIndex++;
            if (currentSourceIndex < sources.length) {
                audio.src = sources[currentSourceIndex].src;
                audio.play();
            }
        });
    });