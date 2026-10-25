<?php

namespace Database\Seeders;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Post;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    /**
     * Seed a complete sample portfolio the owner can edit.
     */
    public function run(): void
    {
        if (User::query()->where('email', 'admin@example.com')->doesntExist()) {
            User::factory()->create([
                'name' => 'Portfolio Owner',
                'email' => 'admin@example.com',
            ]);
        }

        if (SiteSetting::query()->exists()) {
            return;
        }

        SiteSetting::query()->create([
            'site_name' => 'Avery Lang',
            'tagline' => 'Product design and interface engineering',
            'accent_color' => '#1b6b4a',
            'meta_title' => 'Avery Lang',
            'meta_description' => 'Product designer and frontend engineer. Sample portfolio you can replace from the admin panel.',
            'footer_note' => 'Sample portfolio content. Sign in and replace every detail with your own.',
            'contact_email' => 'mahrabbappy33@gmail.com',
            'availability_label' => 'Available for selected projects',
        ]);

        Profile::query()->create([
            'full_name' => 'Avery Lang',
            'role_title' => 'Product designer and frontend engineer',
            'location' => 'Lisbon, Portugal',
            'email' => 'mahrabbappy33@gmail.com',
            'phone' => '+1 555 010 2040',
            'hero_eyebrow' => 'Independent studio',
            'hero_headline' => 'Interfaces with a point of view.',
            'hero_summary' => 'I partner with founders and product teams to shape digital products that feel considered, fast, and easy to trust.',
            'about' => "This is sample biography copy for a reusable portfolio.\n\nReplace it with the story you want visitors to remember: the kind of work you take, the way you collaborate, and what people can expect after they write.\n\nThe public site reads this text from the database, so handing the project to someone else does not require a code change.",
        ]);

        $links = [
            ['Email', 'mailto:mahrabbappy33@gmail.com', 1],
            ['LinkedIn', 'https://www.linkedin.com/in/iam-mehrabbappy', 2],
            ['GitHub', 'https://github.com/Ami-mehrab', 3],
        ];

        foreach ($links as [$label, $url, $order]) {
            SocialLink::query()->create([
                'label' => $label,
                'url' => $url,
                'sort_order' => $order,
            ]);
        }

        Experience::query()->create([
            'company' => 'Northline',
            'role' => 'Lead product designer',
            'location' => 'Remote',
            'summary' => 'Led the redesign of an operations platform used by dispatch teams every morning. Cut the daily planning flow from eleven screens to four.',
            'start_date' => '2023-04-01',
            'is_current' => true,
            'sort_order' => 1,
        ]);

        Experience::query()->create([
            'company' => 'Harbor Studio',
            'role' => 'Product designer',
            'location' => 'Lisbon',
            'summary' => 'Designed marketing sites and product interfaces for early-stage teams, then stayed on to help engineers ship them.',
            'start_date' => '2020-01-01',
            'end_date' => '2023-03-01',
            'is_current' => false,
            'sort_order' => 2,
        ]);

        Experience::query()->create([
            'company' => 'Field & Co.',
            'role' => 'Frontend engineer',
            'location' => 'Porto',
            'summary' => 'Built accessible component libraries and the marketing site system still used by the brand team.',
            'start_date' => '2018-06-01',
            'end_date' => '2019-12-01',
            'is_current' => false,
            'sort_order' => 3,
        ]);

        Education::query()->create([
            'school' => 'University of Lisbon',
            'credential' => 'BA, Communication Design',
            'summary' => 'Studied typography, editorial systems, and interaction.',
            'start_year' => 2014,
            'end_year' => 2018,
            'sort_order' => 1,
        ]);

        $skills = [
            ['Interface design', 'Design', 1],
            ['Design systems', 'Design', 2],
            ['Art direction', 'Design', 3],
            ['Laravel', 'Engineering', 4],
            ['React', 'Engineering', 5],
            ['Accessibility', 'Engineering', 6],
            ['Workshops', 'Practice', 7],
            ['Writing', 'Practice', 8],
        ];

        foreach ($skills as [$name, $group, $order]) {
            Skill::query()->create([
                'name' => $name,
                'group_name' => $group,
                'sort_order' => $order,
            ]);
        }

        $services = [
            ['Product design', 'Research, flows, and interface design for new products and the messy ones that need a clearer path.', 1],
            ['Design systems', 'Tokens, components, and documentation a small team can actually keep using.', 2],
            ['Interface engineering', 'Production React and Laravel builds when the design should ship with the same care it was drawn.', 3],
        ];

        foreach ($services as [$title, $summary, $order]) {
            Service::query()->create([
                'title' => $title,
                'summary' => $summary,
                'sort_order' => $order,
                'is_visible' => true,
            ]);
        }

        Project::query()->create([
            'title' => 'Northline Atlas',
            'slug' => 'northline-atlas',
            'summary' => 'An operations dashboard that lets a freight team plan the morning without a spreadsheet open beside it.',
            'body' => "Northline's planners were copying the same routes between three tools before the first truck left.\n\nI mapped the morning with the dispatch lead, then designed a single board for capacity, delays, and handoff notes. The engineering team and I built the interface in Laravel and React.\n\nThe result is a quieter start to the day and a record of decisions the next shift can trust.",
            'client' => 'Northline',
            'year' => 2025,
            'technologies' => ['Product design', 'Laravel', 'React'],
            'project_url' => 'https://example.com/northline',
            'is_featured' => true,
            'is_published' => true,
            'sort_order' => 1,
        ]);

        Project::query()->create([
            'title' => 'Kindred Notes',
            'slug' => 'kindred-notes',
            'summary' => 'A research notebook for teams who want their sources, quotes, and decisions in one calm place.',
            'body' => "Kindred started as a shared document that nobody wanted to open.\n\nWe replaced it with a notebook that keeps sources beside the claim they support. The writing surface stays plain. The structure shows up only when someone needs to trace a decision.\n\nIt is sample case-study copy. Edit the title, summary, and story to match a real project.",
            'client' => 'Kindred',
            'year' => 2024,
            'technologies' => ['Research', 'Interface design', 'React'],
            'project_url' => 'https://example.com/kindred',
            'is_featured' => true,
            'is_published' => true,
            'sort_order' => 2,
        ]);

        Project::query()->create([
            'title' => 'Lumen Market',
            'slug' => 'lumen-market',
            'summary' => 'Brand, catalog, and checkout for a ceramic studio selling small batches without looking like a template.',
            'body' => "Lumen needed a shop that felt like the studio, not a theme.\n\nI designed the catalog around the pieces themselves: large photographs, short notes from the maker, and a checkout that does not interrupt the visit.\n\nReplace this project, or duplicate the pattern, whenever you add new work.",
            'client' => 'Lumen',
            'year' => 2024,
            'technologies' => ['Brand', 'Ecommerce', 'Laravel'],
            'is_featured' => true,
            'is_published' => true,
            'sort_order' => 3,
        ]);

        Project::query()->create([
            'title' => 'Field Kit',
            'slug' => 'field-kit',
            'summary' => 'A draft case study. Unpublished projects stay off the public site until you are ready.',
            'body' => 'This draft is visible in the admin and hidden from visitors.',
            'client' => 'Internal',
            'year' => 2026,
            'technologies' => ['Draft'],
            'is_featured' => false,
            'is_published' => false,
            'sort_order' => 4,
        ]);

        Testimonial::query()->create([
            'name' => 'Sample Client',
            'role' => 'Operations lead',
            'company' => 'Northline',
            'quote' => 'Avery made a complicated morning feel obvious. The team still talks about the first week without the spreadsheet.',
            'is_published' => true,
            'sort_order' => 1,
        ]);

        Testimonial::query()->create([
            'name' => 'Sample Founder',
            'role' => 'Founder',
            'company' => 'Kindred',
            'quote' => 'Clear, calm, and specific. The product finally sounded like us.',
            'is_published' => true,
            'sort_order' => 2,
        ]);

        Post::query()->create([
            'title' => 'Designing for the second reading',
            'slug' => 'designing-for-the-second-reading',
            'excerpt' => 'The first visit earns attention. The second visit is where a product proves it remembers.',
            'body' => "Most interfaces are rehearsed for a first impression.\n\nThe second visit is quieter. People return with a task, not curiosity. Labels that felt charming the first time become friction. I now review every flow by walking it twice: once as a stranger, and once as someone who already knows what they want.\n\nThis essay is sample writing. Edit it, or replace it with your own notes.",
            'is_published' => true,
            'published_at' => now()->subDays(12),
        ]);

        Post::query()->create([
            'title' => 'What I keep in a project brief',
            'slug' => 'what-i-keep-in-a-project-brief',
            'excerpt' => 'A short brief beats a long deck when the goal, the constraint, and the owner are visible.',
            'body' => "Before I draw, I want four things written down.\n\nWho it is for. What changes if the work succeeds. What we will not try to solve. And who can say the work is done.\n\nEverything else can stay in conversation. These four lines keep the project from drifting when the pictures start to look finished.",
            'is_published' => true,
            'published_at' => now()->subDays(30),
        ]);

        Post::query()->create([
            'title' => 'Pricing a small engagement',
            'slug' => 'pricing-a-small-engagement',
            'excerpt' => 'An unpublished draft you can finish later.',
            'body' => 'Drafts stay in the admin until you publish them.',
            'is_published' => false,
            'published_at' => null,
        ]);
    }
}
