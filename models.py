from django.db import models
from django.utils.timezone import now


class Question(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    question_text = models.CharField(max_length=500)
    grade = models.IntegerField(default=50)

    def __str__(self):
        return self.question_text

    def is_get_score(self, selected_ids):
        all_choices = self.choice_set.all()
        correct_ids = set(all_choices.filter(is_correct=True).values_list('id', flat=True))
        selected_set = set(int(choice_id) for choice_id in selected_ids)
        return correct_ids == selected_set


class Choice(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    choice_text = models.CharField(max_length=250)
    is_correct = models.BooleanField(default=False)

    def __str__(self):
        return self.choice_text


class Submission(models.Model):
    enrollment = models.ForeignKey(Enrollment, on_delete=models.CASCADE)
    choices = models.ManyToManyField(Choice)
    submitted_at = models.DateTimeField(default=now)

    def __str__(self):
        return f"Submission {self.id} - Enrollment {self.enrollment.id}"
