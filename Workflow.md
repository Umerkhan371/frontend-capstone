# AI Prompting Workflow

## Round 1

I used a simple prompt:

"Create a settings form with validation."

The AI generated a working form with basic validation.

However, the validation was limited.

The code structure was simple.

There were no unit tests.

Accessibility improvements were missing.


## Round 2

I used a detailed prompt with clear requirements.

The AI used React Hook Form.

Email validation was improved.

Password validation required at least 8 characters.

Accessible labels and error messages were added.

The Save button was disabled during submission.

Unit tests were generated.

Overall code quality was much better.


## Comparison

Round 2 produced cleaner and more maintainable code.

Validation was stronger.

Accessibility was improved.

The code was easier to review.

Unit tests increased confidence.


## AI Mistakes

In Round 1 the AI skipped accessibility and testing.

In Round 2 the AI initially missed one validation case, which I corrected after review.


## Conclusion

Providing detailed prompts produced significantly better code with fewer issues and required less manual review.