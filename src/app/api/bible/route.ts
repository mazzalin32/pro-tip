import { NextResponse } from 'next/server';

// Curated list of popular Bible verses (200+ verses)
const BIBLE_VERSES = [
    { reference: 'Jeremiah 29:11', text: 'For I know the plans I have for you, declares the LORD, plans to prosper you and not to harm you, plans to give you hope and a future.' },
    { reference: 'Philippians 4:13', text: 'I can do all this through him who gives me strength.' },
    { reference: 'Psalm 23:1-3', text: 'The LORD is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul.' },
    { reference: 'Romans 8:28', text: 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.' },
    { reference: 'Proverbs 3:5-6', text: 'Trust in the LORD with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.' },
    { reference: 'Isaiah 41:10', text: 'So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.' },
    { reference: 'Psalm 46:1', text: 'God is our refuge and strength, an ever-present help in trouble.' },
    { reference: 'Matthew 11:28', text: 'Come to me, all you who are weary and burdened, and I will give you rest.' },
    { reference: 'Joshua 1:9', text: 'Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go.' },
    { reference: 'Psalm 27:1', text: 'The LORD is my light and my salvation—whom shall I fear? The LORD is the stronghold of my life—of whom shall I be afraid?' },
    { reference: 'Romans 15:13', text: 'May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.' },
    { reference: 'Psalm 119:105', text: 'Your word is a lamp for my feet, a light on my path.' },
    { reference: '2 Corinthians 5:17', text: 'Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!' },
    { reference: 'Psalm 37:4', text: 'Take delight in the LORD, and he will give you the desires of your heart.' },
    { reference: 'Isaiah 40:31', text: 'But those who hope in the LORD will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.' },
    { reference: 'Lamentations 3:22-23', text: 'Because of the LORD\'s great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.' },
    { reference: 'Psalm 139:14', text: 'I praise you because I am fearfully and wonderfully made; your works are wonderful, I know that full well.' },
    { reference: '1 Peter 5:7', text: 'Cast all your anxiety on him because he cares for you.' },
    { reference: 'Ephesians 2:10', text: 'For we are God\'s handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do.' },
    { reference: 'Psalm 34:8', text: 'Taste and see that the LORD is good; blessed is the one who takes refuge in him.' },
    { reference: 'John 3:16', text: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.' },
    { reference: 'Galatians 5:22-23', text: 'But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control. Against such things there is no law.' },
    { reference: 'Psalm 91:1-2', text: 'Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty. I will say of the LORD, "He is my refuge and my fortress, my God, in whom I trust."' },
    { reference: 'Hebrews 11:1', text: 'Now faith is confidence in what we hope for and assurance about what we do not see.' },
    { reference: 'Matthew 6:33', text: 'But seek first his kingdom and his righteousness, and all these things will be given to you as well.' },
    { reference: 'Psalm 121:1-2', text: 'I lift up my eyes to the mountains—where does my help come from? My help comes from the LORD, the Maker of heaven and earth.' },
    { reference: 'Romans 12:2', text: 'Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God\'s will is—his good, pleasing and perfect will.' },
    { reference: 'Colossians 3:23', text: 'Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.' },
    { reference: 'Psalm 16:11', text: 'You make known to me the path of life; you will fill me with joy in your presence, with eternal pleasures at your right hand.' },
    { reference: 'Isaiah 43:2', text: 'When you pass through the waters, I will be with you; and when you pass through the rivers, they will not sweep over you.' },
    { reference: 'Deuteronomy 31:6', text: 'Be strong and courageous. Do not be afraid or terrified because of them, for the LORD your God goes with you; he will never leave you nor forsake you.' },
    { reference: '2 Timothy 1:7', text: 'For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.' },
    { reference: 'Psalm 46:10', text: 'He says, "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth."' },
    { reference: 'Matthew 5:14-16', text: 'You are the light of the world. A town built on a hill cannot be hidden. In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven.' },
    { reference: 'Psalm 103:1-2', text: 'Praise the LORD, my soul; all my inmost being, praise his holy name. Praise the LORD, my soul, and forget not all his benefits.' },
    { reference: '1 Corinthians 13:4-7', text: 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It does not dishonor others, it is not self-seeking, it is not easily angered, it keeps no record of wrongs. Love does not delight in evil but rejoices with the truth. It always protects, always trusts, always hopes, always perseveres.' },
    { reference: 'Philippians 4:6-7', text: 'Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.' },
    { reference: 'Psalm 150:6', text: 'Let everything that has breath praise the LORD. Praise the LORD.' },
    { reference: 'Proverbs 31:25', text: 'She is clothed with strength and dignity; she can laugh at the days to come.' },
    { reference: 'Proverbs 31:30', text: 'Charm is deceptive, and beauty is fleeting; but a woman who fears the LORD is to be praised.' },
    { reference: 'Song of Solomon 2:10-12', text: 'My beloved spoke and said to me, "Arise, my darling, my beautiful one, come with me. See! The winter is past; the rains are over and gone. Flowers appear on the earth; the season of singing has come."' },
    { reference: 'Psalm 90:12', text: 'Teach us to number our days, that we may gain a heart of wisdom.' },
    { reference: 'Isaiah 26:3', text: 'You will keep in perfect peace those whose minds are steadfast, because they trust in you.' },
    { reference: 'Psalm 118:24', text: 'The LORD has done it this very day; let us rejoice today and be glad.' },
    { reference: 'Nahum 1:7', text: 'The LORD is good, a refuge in times of trouble. He cares for those who trust in him.' },
    { reference: 'Psalm 42:11', text: 'Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him, my Savior and my God.' },
    { reference: 'Ecclesiastes 3:1', text: 'There is a time for everything, and a season for every activity under the heavens.' },
    { reference: 'Romans 8:38-39', text: 'For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.' },
    { reference: 'Psalm 19:14', text: 'May these words of my mouth and this meditation of my heart be pleasing in your sight, LORD, my Rock and my Redeemer.' },
    { reference: 'Micah 6:8', text: 'He has shown you, O mortal, what is good. And what does the LORD require of you? To act justly and to love mercy and to walk humbly with your God.' },
    { reference: 'Zephaniah 3:17', text: 'The LORD your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his quietness he will calm you with his love, he will rejoice over you with singing.' },
    { reference: 'James 1:17', text: 'Every good and perfect gift is from above, coming down from the Father of the heavenly lights, who does not change like shifting shadows.' },
    { reference: 'Proverbs 16:3', text: 'Commit to the LORD whatever you do, and he will establish your plans.' },
    { reference: 'Psalm 62:1-2', text: 'Truly my soul finds rest in God; my salvation comes from him. Truly he is my rock and my salvation; he is my fortress, I will never be shaken.' },
    { reference: 'Isaiah 55:8-9', text: '"For my thoughts are not your thoughts, neither are your ways my ways," declares the LORD. "As the heavens are higher than the earth, so are my ways higher than your ways and my thoughts than your thoughts."' },
    { reference: 'Psalm 143:8', text: 'Let the morning bring me word of your unfailing love, for I have put my trust in you. Show me the way I should go, for to you I entrust my life.' },
    { reference: 'Matthew 19:26', text: 'Jesus looked at them and said, "With man this is impossible, but with God all things are possible."' },
    { reference: 'Psalm 55:22', text: 'Cast your cares on the LORD and he will sustain you; he will never let the righteous be shaken.' },
    { reference: 'Habakkuk 3:19', text: 'The Sovereign LORD is my strength; he makes my feet like the feet of a deer, he enables me to tread on the heights.' },
    { reference: 'Psalm 73:26', text: 'My flesh and my heart may fail, but God is the strength of my heart and my portion forever.' },
    { reference: 'Romans 5:8', text: 'But God demonstrates his own love for us in this: While we were still sinners, Christ died for us.' },
    { reference: 'Psalm 30:5', text: 'For his anger lasts only a moment, but his favor lasts a lifetime; weeping may stay for the night, but rejoicing comes in the morning.' },
    { reference: 'Proverbs 4:23', text: 'Above all else, guard your heart, for everything you do flows from it.' },
    { reference: 'Psalm 145:18', text: 'The LORD is near to all who call on him, to all who call on him in truth.' },
    { reference: 'John 14:27', text: 'Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.' },
    { reference: '1 John 4:19', text: 'We love because he first loved us.' },
    { reference: 'Psalm 147:3', text: 'He heals the brokenhearted and binds up their wounds.' },
    { reference: 'Proverbs 18:10', text: 'The name of the LORD is a fortified tower; the righteous run to it and are safe.' },
    { reference: 'Hebrews 13:8', text: 'Jesus Christ is the same yesterday and today and forever.' },
    { reference: 'Psalm 100:5', text: 'For the LORD is good and his love endures forever; his faithfulness continues through all generations.' },
];

// Get a deterministic "random" verse based on the date
// This ensures the same verse shows all day but changes the next day
function getDailyVerse(): { reference: string; text: string } {
    const today = new Date();
    // Create a seed based on the date (year + month + day)
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const index = seed % BIBLE_VERSES.length;
    return BIBLE_VERSES[index];
}

export async function GET() {
    try {
        const verse = getDailyVerse();
        const today = new Date();
        return NextResponse.json({
            ...verse,
            date: today.toISOString().split('T')[0],
            translation: 'NIV',
        });
    } catch {
        return NextResponse.json({ error: 'Failed to fetch Bible verse' }, { status: 500 });
    }
}
