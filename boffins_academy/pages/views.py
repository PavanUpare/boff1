from django.shortcuts import render, redirect
from django.views.decorators.http import require_http_methods
from django.contrib import messages

from .forms import ContactForm


# ---------- STATIC PAGES ----------

def home(request):
    return render(
        request,
        "pages/home.html",
        {
            "hero": {
                "trust_text": "Trusted by 15,000+ Students • 10 Years of Excellence",
                "headline_top": "Transform Your Career With",
                "headline_highlight": "Industry-Ready Tech Skills",
                "subtext": (
                    "Master Data Science, Full Stack Development, Cloud & DevOps, "
                    "or Digital Marketing through hands-on training, build a professional "
                    "portfolio, and land your dream job."
                ),
                "primary_cta": "Explore Courses",
                "secondary_cta": "Get Free Counselling",
            },
        },
    )


def gallery(request):
    return render(request, "pages/gallery.html")


def about(request):
    return render(request, "pages/about.html")


def courses(request):
    return render(request, "pages/courses.html")


def instructors(request):
    return render(request, "pages/instructors.html")


# ---------- CONTACT PAGE ----------

@require_http_methods(["GET", "POST"])
def contact(request):
    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()

            messages.success(
                request,
                "Message sent successfully. We’ll contact you soon."
            )

            # IMPORTANT: redirect WITHOUT query params
            return redirect("contact")
    else:
        form = ContactForm()

    context = {
        "form": form,

        # LEFT INFO CARDS
        "phone_lines": [
            "+91 1122334455",
            "+91 1122334455",
        ],
        "email_lines": [
            "info@boffinsacademy.com",
            "admissions@boffinsacademy.com",
        ],
        "location_lines": [
            "IT Park, Nagpur, Maharashtra",
            "Postal Code – 440022",
        ],
        "hours_lines": [
            "Mon–Fri: 9:00 AM – 7:00 PM",
            "Sat: 10:00 AM – 5:00 PM",
        ],
    }

    return render(request, "pages/contact.html", context)
