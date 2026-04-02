import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://api.deepseek.com/v1',
    });

    const { cuisineType, location, targetMarket, seatCount, pricePoint, startupBudget } = await req.json();

    const prompt = `You are an expert restaurant consultant and culinary business analyst.

Generate a comprehensive Restaurant Business Plan & Menu Engineering Report based on the following inputs:

**Restaurant Details:**
- Cuisine Type: ${cuisineType}
- Location: ${location}
- Target Market: ${targetMarket}
- Seat Count: ${seatCount}
- Price Point: ${pricePoint}
- Startup Budget: ${startupBudget}

Please provide a detailed report with the following sections:

## 1. EXECUTIVE SUMMARY
Brief overview of the restaurant concept, mission statement, and key business highlights.

## 2. MARKET ANALYSIS
- Target customer profile
- Competitive landscape overview
- Market opportunities and trends for ${cuisineType} in ${location}

## 3. MENU ENGINEERING REPORT
Based on ${cuisineType} cuisine, ${pricePoint} price point, and ${targetMarket} target market:

### 🔥 POPULAR ITEMS (High Volume, Medium-High Margin)
List 3-4 menu items that drive high customer traffic. Include name, description, estimated food cost %, estimated menu price.

### ⭐ SIGNATURE ITEMS (Medium-High Volume, High Margin — Your Brand Heroes)
List 3-4 dishes that define your restaurant's identity. Include name, description, estimated food cost %, estimated menu price.

### 💰 HIGH-MARGIN ITEMS (Lower Prep Cost, Higher Perceived Value)
List 3-4 items with the best contribution margin. Include name, description, estimated food cost %, estimated menu price.

## 4. FINANCIAL PROJECTIONS
- Estimated monthly revenue (optimistic/conservative ranges)
- Break-even analysis
- Target food cost %: 28-32%
- Target labor cost %: 28-35%
- Estimated net margin: 5-15%

## 5. MENU PRICING STRATEGY
- Entry-level item price range
- Core menu price range
- Premium signature item pricing

## 6. STARTUP BUDGET ALLOCATION
Suggested allocation of ${startupBudget}:
- Kitchen equipment & buildout: __%
- Initial inventory & supplies: __%
- Marketing & pre-opening: __%
- Working capital reserve: __%
- Licenses & permits: __%

## 7. KEY SUCCESS FACTORS
Top 5 actionable recommendations for this restaurant's success.

Format the output clearly with bold headers, emojis, and structured sections. Be specific and actionable in all recommendations.`;

    const response = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    });

    return NextResponse.json({ result: response.choices[0].message.content });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Generation failed' },
      { status: 500 }
    );
  }
}
