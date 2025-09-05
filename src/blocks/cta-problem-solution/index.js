import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, InspectorControls, ColorPalette } from '@wordpress/block-editor';
import { registerBlockType } from '@wordpress/blocks';
import { 
    TextControl, 
    PanelBody, 
    ToggleControl, 
    Button, 
    RangeControl,
    SelectControl,
    GradientPicker 
} from '@wordpress/components';
import './style.scss';
import './editor.scss';

registerBlockType('xgenious/cta-problem-solution', {
    edit: ({ attributes, setAttributes }) => {
        const {
            problemTitle,
            solutionTitle,
            problemItems,
            solutionItems,
            ctaTitle,
            ctaText,
            ctaUrl,
            showCTA,
            titleColor,
            problemTitleColor,
            solutionTitleColor,
            problemItemColor,
            solutionItemColor,
            ctaColor,
            ctaBackgroundColor,
            backgroundColor,
            backgroundGradient,
            useGradient,
            problemBackgroundColor,
            solutionBackgroundColor,
            problemBorderColor,
            solutionBorderColor,
            borderRadius,
            padding,
            titleFontSize,
            subtitleFontSize,
            itemFontSize,
            ctaBorderRadius,
            layout,
            problemIcon,
            solutionIcon,
            showIcons
        } = attributes;

        const blockProps = useBlockProps({
            className: `xgcta-problem-solution xgcta-problem-solution-${layout}`,
            style: {
                background: useGradient ? backgroundGradient : backgroundColor,
                borderRadius: `${borderRadius}px`,
                padding: `${padding}px`,
            }
        });

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Content Settings', 'xgcta')} initialOpen={true}>
                        <TextControl
                            label={__('Problem Title', 'xgcta')}
                            value={problemTitle}
                            onChange={(value) => setAttributes({ problemTitle: value })}
                            placeholder={__('Without Our Solution', 'xgcta')}
                        />
                        <TextControl
                            label={__('Solution Title', 'xgcta')}
                            value={solutionTitle}
                            onChange={(value) => setAttributes({ solutionTitle: value })}
                            placeholder={__('With Our Solution', 'xgcta')}
                        />
                        <ToggleControl
                            label={__('Show Icons', 'xgcta')}
                            checked={showIcons}
                            onChange={(value) => setAttributes({ showIcons: value })}
                        />
                        {showIcons && (
                            <>
                                <TextControl
                                    label={__('Problem Icon', 'xgcta')}
                                    value={problemIcon}
                                    onChange={(value) => setAttributes({ problemIcon: value })}
                                    placeholder="❌"
                                />
                                <TextControl
                                    label={__('Solution Icon', 'xgcta')}
                                    value={solutionIcon}
                                    onChange={(value) => setAttributes({ solutionIcon: value })}
                                    placeholder="✅"
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Problem Items', 'xgcta')} initialOpen={false}>
                        {problemItems.map((item, index) => (
                            <div key={index} style={{ marginBottom: '10px' }}>
                                <TextControl
                                    label={__(`Problem Item ${index + 1}`, 'xgcta')}
                                    value={item}
                                    onChange={(value) => {
                                        const newItems = [...problemItems];
                                        newItems[index] = value;
                                        setAttributes({ problemItems: newItems });
                                    }}
                                    placeholder={__('Enter problem item...', 'xgcta')}
                                />
                                {problemItems.length > 1 && (
                                    <Button
                                        isDestructive
                                        isSmall
                                        onClick={() => {
                                            const newItems = problemItems.filter((_, i) => i !== index);
                                            setAttributes({ problemItems: newItems });
                                        }}
                                    >
                                        {__('Remove', 'xgcta')}
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button
                            isPrimary
                            isSmall
                            onClick={() => {
                                setAttributes({ problemItems: [...problemItems, ''] });
                            }}
                        >
                            {__('Add Problem Item', 'xgcta')}
                        </Button>
                    </PanelBody>

                    <PanelBody title={__('Solution Items', 'xgcta')} initialOpen={false}>
                        {solutionItems.map((item, index) => (
                            <div key={index} style={{ marginBottom: '10px' }}>
                                <TextControl
                                    label={__(`Solution Item ${index + 1}`, 'xgcta')}
                                    value={item}
                                    onChange={(value) => {
                                        const newItems = [...solutionItems];
                                        newItems[index] = value;
                                        setAttributes({ solutionItems: newItems });
                                    }}
                                    placeholder={__('Enter solution item...', 'xgcta')}
                                />
                                {solutionItems.length > 1 && (
                                    <Button
                                        isDestructive
                                        isSmall
                                        onClick={() => {
                                            const newItems = solutionItems.filter((_, i) => i !== index);
                                            setAttributes({ solutionItems: newItems });
                                        }}
                                    >
                                        {__('Remove', 'xgcta')}
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button
                            isPrimary
                            isSmall
                            onClick={() => {
                                setAttributes({ solutionItems: [...solutionItems, ''] });
                            }}
                        >
                            {__('Add Solution Item', 'xgcta')}
                        </Button>
                    </PanelBody>

                    <PanelBody title={__('CTA Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Show CTA Section', 'xgcta')}
                            checked={showCTA}
                            onChange={(value) => setAttributes({ showCTA: value })}
                        />
                        {showCTA && (
                            <>
                                <TextControl
                                    label={__('CTA Title', 'xgcta')}
                                    value={ctaTitle}
                                    onChange={(value) => setAttributes({ ctaTitle: value })}
                                    placeholder={__('Ready to get started?', 'xgcta')}
                                />
                                <TextControl
                                    label={__('CTA Button Text', 'xgcta')}
                                    value={ctaText}
                                    onChange={(value) => setAttributes({ ctaText: value })}
                                    placeholder={__('Get Started Today', 'xgcta')}
                                />
                                <TextControl
                                    label={__('CTA URL', 'xgcta')}
                                    value={ctaUrl}
                                    onChange={(value) => setAttributes({ ctaUrl: value })}
                                    placeholder="https://"
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Layout Settings', 'xgcta')} initialOpen={false}>
                        <SelectControl
                            label={__('Layout', 'xgcta')}
                            value={layout}
                            onChange={(value) => setAttributes({ layout: value })}
                            options={[
                                { label: __('Side by Side', 'xgcta'), value: 'sidebyside' },
                                { label: __('Stacked', 'xgcta'), value: 'stacked' }
                            ]}
                        />
                        <RangeControl
                            label={__('Title Font Size', 'xgcta')}
                            value={titleFontSize}
                            onChange={(value) => setAttributes({ titleFontSize: value })}
                            min={16}
                            max={36}
                        />
                        <RangeControl
                            label={__('Subtitle Font Size', 'xgcta')}
                            value={subtitleFontSize}
                            onChange={(value) => setAttributes({ subtitleFontSize: value })}
                            min={12}
                            max={24}
                        />
                        <RangeControl
                            label={__('Item Font Size', 'xgcta')}
                            value={itemFontSize}
                            onChange={(value) => setAttributes({ itemFontSize: value })}
                            min={10}
                            max={20}
                        />
                        <RangeControl
                            label={__('Border Radius', 'xgcta')}
                            value={borderRadius}
                            onChange={(value) => setAttributes({ borderRadius: value })}
                            min={0}
                            max={50}
                        />
                        <RangeControl
                            label={__('Padding', 'xgcta')}
                            value={padding}
                            onChange={(value) => setAttributes({ padding: value })}
                            min={10}
                            max={100}
                        />
                    </PanelBody>

                    <PanelBody title={__('Color Settings', 'xgcta')} initialOpen={false}>
                        <p><strong>{__('Main Title Color', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={titleColor}
                            onChange={(value) => setAttributes({ titleColor: value })}
                        />
                        <p><strong>{__('Problem Title Color', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={problemTitleColor}
                            onChange={(value) => setAttributes({ problemTitleColor: value })}
                        />
                        <p><strong>{__('Solution Title Color', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={solutionTitleColor}
                            onChange={(value) => setAttributes({ solutionTitleColor: value })}
                        />
                        <p><strong>{__('Problem Items Color', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={problemItemColor}
                            onChange={(value) => setAttributes({ problemItemColor: value })}
                        />
                        <p><strong>{__('Solution Items Color', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={solutionItemColor}
                            onChange={(value) => setAttributes({ solutionItemColor: value })}
                        />
                        {showCTA && (
                            <>
                                <p><strong>{__('CTA Text Color', 'xgcta')}</strong></p>
                                <ColorPalette
                                    value={ctaColor}
                                    onChange={(value) => setAttributes({ ctaColor: value })}
                                />
                                <p><strong>{__('CTA Background Color', 'xgcta')}</strong></p>
                                <ColorPalette
                                    value={ctaBackgroundColor}
                                    onChange={(value) => setAttributes({ ctaBackgroundColor: value })}
                                />
                                <RangeControl
                                    label={__('CTA Border Radius', 'xgcta')}
                                    value={ctaBorderRadius}
                                    onChange={(value) => setAttributes({ ctaBorderRadius: value })}
                                    min={0}
                                    max={50}
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Box Colors', 'xgcta')} initialOpen={false}>
                        <p><strong>{__('Problem Box Background', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={problemBackgroundColor}
                            onChange={(value) => setAttributes({ problemBackgroundColor: value })}
                        />
                        <p><strong>{__('Problem Box Border', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={problemBorderColor}
                            onChange={(value) => setAttributes({ problemBorderColor: value })}
                        />
                        <p><strong>{__('Solution Box Background', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={solutionBackgroundColor}
                            onChange={(value) => setAttributes({ solutionBackgroundColor: value })}
                        />
                        <p><strong>{__('Solution Box Border', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={solutionBorderColor}
                            onChange={(value) => setAttributes({ solutionBorderColor: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Background Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Use Gradient Background', 'xgcta')}
                            checked={useGradient}
                            onChange={(value) => setAttributes({ useGradient: value })}
                        />
                        {useGradient ? (
                            <>
                                <p><strong>{__('Background Gradient', 'xgcta')}</strong></p>
                                <GradientPicker
                                    value={backgroundGradient}
                                    onChange={(value) => setAttributes({ backgroundGradient: value })}
                                />
                            </>
                        ) : (
                            <>
                                <p><strong>{__('Background Color', 'xgcta')}</strong></p>
                                <ColorPalette
                                    value={backgroundColor}
                                    onChange={(value) => setAttributes({ backgroundColor: value })}
                                />
                            </>
                        )}
                    </PanelBody>
                </InspectorControls>

                <div {...blockProps}>
                    <div className="xgcta-problem-solution-content">
                        <div className={`xgcta-comparison xgcta-layout-${layout}`}>
                            <div className="xgcta-problem-box" style={{
                                background: problemBackgroundColor,
                                border: `2px solid ${problemBorderColor}`,
                                borderRadius: `${borderRadius}px`,
                                padding: '20px'
                            }}>
                                <div className="xgcta-problem-header">
                                    {showIcons && (
                                        <span className="xgcta-problem-icon" style={{ fontSize: '24px', marginRight: '10px' }}>
                                            {problemIcon}
                                        </span>
                                    )}
                                    <RichText
                                        tagName="h3"
                                        className="xgcta-problem-title"
                                        value={problemTitle}
                                        onChange={(value) => setAttributes({ problemTitle: value })}
                                        placeholder={__('Without Our Solution', 'xgcta')}
                                        style={{
                                            color: problemTitleColor,
                                            fontSize: `${subtitleFontSize}px`,
                                            margin: '0 0 15px 0'
                                        }}
                                    />
                                </div>
                                <div className="xgcta-problem-items">
                                    {problemItems.map((item, index) => (
                                        <RichText
                                            key={index}
                                            tagName="p"
                                            className="xgcta-problem-item"
                                            value={item}
                                            onChange={(value) => {
                                                const newItems = [...problemItems];
                                                newItems[index] = value;
                                                setAttributes({ problemItems: newItems });
                                            }}
                                            placeholder={__('Problem item...', 'xgcta')}
                                            style={{
                                                color: problemItemColor,
                                                fontSize: `${itemFontSize}px`,
                                                margin: '8px 0'
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="xgcta-solution-box" style={{
                                background: solutionBackgroundColor,
                                border: `2px solid ${solutionBorderColor}`,
                                borderRadius: `${borderRadius}px`,
                                padding: '20px'
                            }}>
                                <div className="xgcta-solution-header">
                                    {showIcons && (
                                        <span className="xgcta-solution-icon" style={{ fontSize: '24px', marginRight: '10px' }}>
                                            {solutionIcon}
                                        </span>
                                    )}
                                    <RichText
                                        tagName="h3"
                                        className="xgcta-solution-title"
                                        value={solutionTitle}
                                        onChange={(value) => setAttributes({ solutionTitle: value })}
                                        placeholder={__('With Our Solution', 'xgcta')}
                                        style={{
                                            color: solutionTitleColor,
                                            fontSize: `${subtitleFontSize}px`,
                                            margin: '0 0 15px 0'
                                        }}
                                    />
                                </div>
                                <div className="xgcta-solution-items">
                                    {solutionItems.map((item, index) => (
                                        <RichText
                                            key={index}
                                            tagName="p"
                                            className="xgcta-solution-item"
                                            value={item}
                                            onChange={(value) => {
                                                const newItems = [...solutionItems];
                                                newItems[index] = value;
                                                setAttributes({ solutionItems: newItems });
                                            }}
                                            placeholder={__('Solution item...', 'xgcta')}
                                            style={{
                                                color: solutionItemColor,
                                                fontSize: `${itemFontSize}px`,
                                                margin: '8px 0'
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {showCTA && (
                            <div className="xgcta-cta-section" style={{ 
                                marginTop: '30px', 
                                textAlign: 'center',
                                background: 'rgba(255,255,255,0.9)',
                                padding: '20px',
                                borderRadius: `${borderRadius}px`
                            }}>
                                <RichText
                                    tagName="h3"
                                    className="xgcta-cta-title"
                                    value={ctaTitle}
                                    onChange={(value) => setAttributes({ ctaTitle: value })}
                                    placeholder={__('Ready to get started?', 'xgcta')}
                                    style={{
                                        color: titleColor,
                                        fontSize: `${titleFontSize}px`,
                                        margin: '0 0 15px 0'
                                    }}
                                />
                                <RichText
                                    tagName="a"
                                    className="xgcta-cta-button"
                                    value={ctaText}
                                    onChange={(value) => setAttributes({ ctaText: value })}
                                    placeholder={__('Get Started Today', 'xgcta')}
                                    style={{
                                        display: 'inline-block',
                                        padding: '12px 30px',
                                        color: ctaColor,
                                        backgroundColor: ctaBackgroundColor,
                                        borderRadius: `${ctaBorderRadius}px`,
                                        textDecoration: 'none',
                                        fontWeight: '600',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </>
        );
    },

    save: ({ attributes }) => {
        const {
            problemTitle,
            solutionTitle,
            problemItems,
            solutionItems,
            ctaTitle,
            ctaText,
            ctaUrl,
            showCTA,
            titleColor,
            problemTitleColor,
            solutionTitleColor,
            problemItemColor,
            solutionItemColor,
            ctaColor,
            ctaBackgroundColor,
            backgroundColor,
            backgroundGradient,
            useGradient,
            problemBackgroundColor,
            solutionBackgroundColor,
            problemBorderColor,
            solutionBorderColor,
            borderRadius,
            padding,
            titleFontSize,
            subtitleFontSize,
            itemFontSize,
            ctaBorderRadius,
            layout,
            problemIcon,
            solutionIcon,
            showIcons
        } = attributes;

        const blockProps = useBlockProps.save({
            className: `xgcta-problem-solution xgcta-problem-solution-${layout}`,
            style: {
                background: useGradient ? backgroundGradient : backgroundColor,
                borderRadius: `${borderRadius}px`,
                padding: `${padding}px`,
            }
        });

        return (
            <div {...blockProps}>
                <div className="xgcta-problem-solution-content">
                    <div className={`xgcta-comparison xgcta-layout-${layout}`}>
                        <div className="xgcta-problem-box" style={{
                            background: problemBackgroundColor,
                            border: `2px solid ${problemBorderColor}`,
                            borderRadius: `${borderRadius}px`,
                            padding: '20px'
                        }}>
                            <div className="xgcta-problem-header">
                                {showIcons && (
                                    <span className="xgcta-problem-icon" style={{ fontSize: '24px', marginRight: '10px' }}>
                                        {problemIcon}
                                    </span>
                                )}
                                <RichText.Content
                                    tagName="h3"
                                    className="xgcta-problem-title"
                                    value={problemTitle}
                                    style={{
                                        color: problemTitleColor,
                                        fontSize: `${subtitleFontSize}px`,
                                        margin: '0 0 15px 0'
                                    }}
                                />
                            </div>
                            <div className="xgcta-problem-items">
                                {problemItems.map((item, index) => (
                                    <RichText.Content
                                        key={index}
                                        tagName="p"
                                        className="xgcta-problem-item"
                                        value={item}
                                        style={{
                                            color: problemItemColor,
                                            fontSize: `${itemFontSize}px`,
                                            margin: '8px 0'
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="xgcta-solution-box" style={{
                            background: solutionBackgroundColor,
                            border: `2px solid ${solutionBorderColor}`,
                            borderRadius: `${borderRadius}px`,
                            padding: '20px'
                        }}>
                            <div className="xgcta-solution-header">
                                {showIcons && (
                                    <span className="xgcta-solution-icon" style={{ fontSize: '24px', marginRight: '10px' }}>
                                        {solutionIcon}
                                    </span>
                                )}
                                <RichText.Content
                                    tagName="h3"
                                    className="xgcta-solution-title"
                                    value={solutionTitle}
                                    style={{
                                        color: solutionTitleColor,
                                        fontSize: `${subtitleFontSize}px`,
                                        margin: '0 0 15px 0'
                                    }}
                                />
                            </div>
                            <div className="xgcta-solution-items">
                                {solutionItems.map((item, index) => (
                                    <RichText.Content
                                        key={index}
                                        tagName="p"
                                        className="xgcta-solution-item"
                                        value={item}
                                        style={{
                                            color: solutionItemColor,
                                            fontSize: `${itemFontSize}px`,
                                            margin: '8px 0'
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {showCTA && ctaUrl && (
                        <div className="xgcta-cta-section" style={{ 
                            marginTop: '30px', 
                            textAlign: 'center',
                            background: 'rgba(255,255,255,0.9)',
                            padding: '20px',
                            borderRadius: `${borderRadius}px`
                        }}>
                            <RichText.Content
                                tagName="h3"
                                className="xgcta-cta-title"
                                value={ctaTitle}
                                style={{
                                    color: titleColor,
                                    fontSize: `${titleFontSize}px`,
                                    margin: '0 0 15px 0'
                                }}
                            />
                            <RichText.Content
                                tagName="a"
                                className="xgcta-cta-button"
                                value={ctaText}
                                href={ctaUrl}
                                style={{
                                    display: 'inline-block',
                                    padding: '12px 30px',
                                    color: ctaColor,
                                    backgroundColor: ctaBackgroundColor,
                                    borderRadius: `${ctaBorderRadius}px`,
                                    textDecoration: 'none',
                                    fontWeight: '600',
                                    border: 'none'
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
        );
    }
});