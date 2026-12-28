<script lang="ts">
	import { banners } from '$lib/banners'
	import { badgesDict } from '$lib/imageMatching'
	import type { Card } from '$lib/types'

	import './cards.css'

	export let card: Card
	export let url: string = ''
	export let ua: string

	const categoryBlockMapping: { [key: string]: number } = {
		common: 1,
		uncommon: 2,
		rare: 3,
		'ultra-rare': 4,
		epic: 5,
		legendary: 6,
	}

	function getEasterEggReplacement(value: any) {
		return value >= 4 ? '4' : String(value)
	}
</script>

<a
	href={url
		? url
		: `https://www.nationstates.net/page=deck/card=${card.id}/season=4?generated_by=Queries__author_main_nation_Kractero__usedBy_${ua}`}
	target="_blank"
	rel="noopener noreferrer"
>
	<div class={`deckcard-container border-2 border-solid ${card.cte === true && 'opacity-50'}`}>
		<div class="deckcard deckcard-season-5" data-cardid={card.id} data-season="5">
			<figure class="front deckcard-category-{card.cardcategory}">
				<article
					class={`s5-card ${card.cardcategory}`}
					style={`--banner-image: url(https://www.nationstates.net/images/cards/s5/banners/${card.banner})`}
				>
					<section class="header">
						<p class="title font-sans">{card.name}</p>
						<div class="rarity-wrapper">
							<span class="rarity">{card.cardcategory}</span>
						</div>
						<div class="rarity-indicator" title={card.cardcategory}>
							{#each Array(categoryBlockMapping[card.cardcategory] || 0).fill(0) as _, index}
								<div class="rarity-indicator-block"></div>
							{/each}
						</div>
					</section>

					<section class="flag-wrapper">
						<div
							class="flag"
							style={`background-image: url(https://www.nationstates.net/images/cards/s5/uploads/${card.flag})`}
						>
							<div class="deckcard-info">
								<div class="deckcard-info-content">
									<div class="deckcard-info-cardnumber">
										<p>#{card.id} /5</p>
									</div>
									<div class="deckcard-info-cardlink">
										<p>Info</p>
									</div>
									<div class="deckcard-info-cardbuttons">
										<p class="button">Gift</p>
									</div>
								</div>
							</div>

							<span class="pretitle">{card.type}</span>
						</div>
					</section>

					<section class="motto-box font-serif">
						<i class="icon-quote"></i>
						<span class="motto">{card.motto}</span>
					</section>

					<div class="main">
						<div class="badges">
							{#each Object.keys(card.badges) as badge}
								{#if banners[badge]}
									<div class="badge">
										<div class={banners[badge]}>
											<i class="icon-flash"></i>{badge}
										</div>
									</div>
								{/if}
							{/each}
						</div>

						<div class="trophies-section">
							<div class="specialbadges">
								{#each Object.keys(card.badges) as badge, i}
									{#if badge === 'Easter Egg'}
										<img
											alt={badge}
											src={`https://www.nationstates.net/images/trophies/${badgesDict[badge].replace('1', getEasterEggReplacement(Object.values(card.badges)[i]))}.png`}
											class="trophy"
											title={badge}
										/>
									{:else if badgesDict[badge]}
										<img
											alt={badge}
											src={`https://www.nationstates.net/images/trophies/${badgesDict[badge]}.png`}
											class="trophy"
											title={badge}
										/>
									{/if}
								{/each}
							</div>

							<div id="trophycabinet">
								{#each Object.keys(card.trophies) as trophy, i}
									<img
										src={`https://www.nationstates.net/images/trophies/${trophy.toLowerCase()}.png`}
										class="trophy"
										alt={`${trophy.toLowerCase()} ranked ${Object.values(card.trophies)[i]}`}
									/>
								{/each}
							</div>
						</div>
					</div>

					<section class="footer">
						<div class="upper-footer">
							<span class="population">
								{card.population}
								<span class="pop-units">b</span>
								<i class="icon-male"></i>
							</span>

							<!-- <span class="gdp">
								{card.gdp}
								<span class="pop-units">t</span>
								<i class="icon-industrial-building"></i>
							</span> -->

							<span class="category">{card.category}</span>
						</div>

						<div class="lower-footer">
							<span>SEASON FIVE</span>
							<span class="font-sans region">
								<p class="rlink">{card.region}</p>
							</span>
						</div>
					</section>
				</article>
			</figure>

			<figure class="back"></figure>
		</div>
	</div>
</a>
