import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls, ColorPalette } from '@wordpress/block-editor';
import { 
    TextControl, 
    PanelBody, 
    ToggleControl, 
    Button, 
    RangeControl,
    SelectControl,
    GradientPicker,
    __experimentalNumberControl as NumberControl
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './style.scss';
import './editor.scss';

registerBlockType('xgenious/cta-floating-bar', {
    edit: ({ attributes, setAttributes }) => {
        const { 
            showEmoji,
            emoji,
            emojiSize,
            title,
            titleColor,
            titleFontSize,
            highlightColor,
            description,
            descriptionColor,
            descriptionFontSize,
            descriptionOpacity,
            buttons,
            buttonBackgroundColor,
            buttonTextColor,
            buttonHoverBackgroundColor,
            buttonHoverTextColor,
            buttonFontSize,
            buttonPadding,
            buttonBorderRadius,
            buttonGap,
            backgroundColor,
            backgroundGradient,
            useGradient,
            containerPadding,
            containerMargin,
            contentGap,
            layout,
            contentAlignment,
            buttonAlignment,
            contentMinWidth,
            mobileLayout,
            mobileAlignment
        } = attributes;
        
        const blockProps = useBlockProps();

        const addButton = () => {
            const newButtons = [...buttons, {
                text: 'New Button',
                url: '#',
                id: Date.now()
            }];
            setAttributes({ buttons: newButtons });
        };

        const removeButton = (index) => {
            const newButtons = buttons.filter((_, i) => i !== index);
            setAttributes({ buttons: newButtons });
        };

        const updateButton = (index, field, value) => {
            const newButtons = [...buttons];
            newButtons[index][field] = value;
            setAttributes({ buttons: newButtons });
        };

        const containerStyle = {
            background: useGradient ? backgroundGradient : backgroundColor,
            padding: `${containerPadding.top}px ${containerPadding.right}px ${containerPadding.bottom}px ${containerPadding.left}px`,
            margin: `${containerMargin.top}px ${containerMargin.right}px ${containerMargin.bottom}px ${containerMargin.left}px`,
            gap: `${contentGap}px`,
            '--highlight-color': highlightColor,
            '--button-bg': buttonBackgroundColor,
            '--button-color': buttonTextColor,
            '--button-hover-bg': buttonHoverBackgroundColor,
            '--button-hover-color': buttonHoverTextColor,
            '--button-gap': `${buttonGap}px`,
            '--content-min-width': `${contentMinWidth}px`
        };

        const emojiStyle = {
            fontSize: `${emojiSize}px`
        };

        const titleStyle = {
            color: titleColor,
            fontSize: `${titleFontSize}px`
        };

        const descriptionStyle = {
            color: descriptionColor,
            fontSize: `${descriptionFontSize}px`,
            opacity: descriptionOpacity
        };

        const buttonStyle = {
            backgroundColor: buttonBackgroundColor,
            color: buttonTextColor,
            fontSize: `${buttonFontSize}px`,
            padding: `${buttonPadding.top}px ${buttonPadding.right}px ${buttonPadding.bottom}px ${buttonPadding.left}px`,
            borderRadius: `${buttonBorderRadius}px`
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Layout Settings', 'xgcta')} initialOpen={true}>
                        <SelectControl
                            label={__('Desktop Layout', 'xgcta')}
                            value={layout}
                            options={[
                                { label: 'Horizontal (Side by Side)', value: 'horizontal' },
                                { label: 'Vertical (Stacked)', value: 'vertical' }
                            ]}
                            onChange={(value) => setAttributes({ layout: value })}
                        />
                        <SelectControl
                            label={__('Content Alignment', 'xgcta')}
                            value={contentAlignment}
                            options={[
                                { label: 'Left', value: 'left' },
                                { label: 'Center', value: 'center' },
                                { label: 'Right', value: 'right' }
                            ]}
                            onChange={(value) => setAttributes({ contentAlignment: value })}
                        />
                        <SelectControl
                            label={__('Button Alignment', 'xgcta')}
                            value={buttonAlignment}
                            options={[
                                { label: 'Left', value: 'left' },
                                { label: 'Center', value: 'center' },
                                { label: 'Right', value: 'right' }
                            ]}
                            onChange={(value) => setAttributes({ buttonAlignment: value })}
                        />
                        <RangeControl
                            label={__('Content Gap', 'xgcta')}
                            value={contentGap}
                            onChange={(value) => setAttributes({ contentGap: value })}
                            min={10}
                            max={80}
                        />
                        <RangeControl
                            label={__('Content Min Width (px)', 'xgcta')}
                            value={contentMinWidth}
                            onChange={(value) => setAttributes({ contentMinWidth: value })}
                            min={200}
                            max={600}
                        />
                    </PanelBody>

                    <PanelBody title={__('Mobile Settings', 'xgcta')} initialOpen={false}>
                        <SelectControl
                            label={__('Mobile Layout', 'xgcta')}
                            value={mobileLayout}
                            options={[
                                { label: 'Stacked (Recommended)', value: 'stacked' },
                                { label: 'Horizontal', value: 'horizontal' }
                            ]}
                            onChange={(value) => setAttributes({ mobileLayout: value })}
                        />
                        <SelectControl
                            label={__('Mobile Alignment', 'xgcta')}
                            value={mobileAlignment}
                            options={[
                                { label: 'Center', value: 'center' },
                                { label: 'Left', value: 'left' },
                                { label: 'Right', value: 'right' }
                            ]}
                            onChange={(value) => setAttributes({ mobileAlignment: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Emoji Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Show Emoji', 'xgcta')}
                            checked={showEmoji}
                            onChange={(value) => setAttributes({ showEmoji: value })}
                        />
                        {showEmoji && (
                            <>
                                <TextControl
                                    label={__('Emoji', 'xgcta')}
                                    value={emoji}
                                    onChange={(value) => setAttributes({ emoji: value })}
                                    placeholder="🎯"
                                />
                                <RangeControl
                                    label={__('Emoji Size', 'xgcta')}
                                    value={emojiSize}
                                    onChange={(value) => setAttributes({ emojiSize: value })}
                                    min={16}
                                    max={48}
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Typography', 'xgcta')} initialOpen={false}>
                        <RangeControl
                            label={__('Title Font Size', 'xgcta')}
                            value={titleFontSize}
                            onChange={(value) => setAttributes({ titleFontSize: value })}
                            min={14}
                            max={32}
                        />
                        <RangeControl
                            label={__('Description Font Size', 'xgcta')}
                            value={descriptionFontSize}
                            onChange={(value) => setAttributes({ descriptionFontSize: value })}
                            min={12}
                            max={24}
                        />
                        <RangeControl
                            label={__('Description Opacity', 'xgcta')}
                            value={descriptionOpacity}
                            onChange={(value) => setAttributes({ descriptionOpacity: value })}
                            min={0.3}
                            max={1}
                            step={0.1}
                        />
                    </PanelBody>

                    <PanelBody title={__('Colors', 'xgcta')} initialOpen={false}>
                        <p>{__('Title Color', 'xgcta')}</p>
                        <ColorPalette
                            value={titleColor}
                            onChange={(value) => setAttributes({ titleColor: value })}
                        />
                        <p>{__('Highlight Color', 'xgcta')}</p>
                        <ColorPalette
                            value={highlightColor}
                            onChange={(value) => setAttributes({ highlightColor: value })}
                        />
                        <p>{__('Description Color', 'xgcta')}</p>
                        <ColorPalette
                            value={descriptionColor}
                            onChange={(value) => setAttributes({ descriptionColor: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Background', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Use Gradient Background', 'xgcta')}
                            checked={useGradient}
                            onChange={(value) => setAttributes({ useGradient: value })}
                        />
                        {useGradient ? (
                            <GradientPicker
                                label={__('Background Gradient', 'xgcta')}
                                value={backgroundGradient}
                                onChange={(value) => setAttributes({ backgroundGradient: value })}
                            />
                        ) : (
                            <>
                                <p>{__('Background Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={backgroundColor}
                                    onChange={(value) => setAttributes({ backgroundColor: value })}
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Button Settings', 'xgcta')} initialOpen={false}>
                        <RangeControl
                            label={__('Button Font Size', 'xgcta')}
                            value={buttonFontSize}
                            onChange={(value) => setAttributes({ buttonFontSize: value })}
                            min={10}
                            max={20}
                        />
                        <RangeControl
                            label={__('Button Border Radius', 'xgcta')}
                            value={buttonBorderRadius}
                            onChange={(value) => setAttributes({ buttonBorderRadius: value })}
                            min={0}
                            max={20}
                        />
                        <RangeControl
                            label={__('Button Gap', 'xgcta')}
                            value={buttonGap}
                            onChange={(value) => setAttributes({ buttonGap: value })}
                            min={5}
                            max={30}
                        />
                        <h4>{__('Button Padding', 'xgcta')}</h4>
                        <RangeControl
                            label={__('Top & Bottom', 'xgcta')}
                            value={buttonPadding.top}
                            onChange={(value) => setAttributes({ 
                                buttonPadding: { 
                                    ...buttonPadding, 
                                    top: value, 
                                    bottom: value 
                                } 
                            })}
                            min={5}
                            max={25}
                        />
                        <RangeControl
                            label={__('Left & Right', 'xgcta')}
                            value={buttonPadding.left}
                            onChange={(value) => setAttributes({ 
                                buttonPadding: { 
                                    ...buttonPadding, 
                                    left: value, 
                                    right: value 
                                } 
                            })}
                            min={10}
                            max={50}
                        />
                        <p>{__('Button Background Color', 'xgcta')}</p>
                        <ColorPalette
                            value={buttonBackgroundColor}
                            onChange={(value) => setAttributes({ buttonBackgroundColor: value })}
                        />
                        <p>{__('Button Text Color', 'xgcta')}</p>
                        <ColorPalette
                            value={buttonTextColor}
                            onChange={(value) => setAttributes({ buttonTextColor: value })}
                        />
                        <p>{__('Button Hover Background', 'xgcta')}</p>
                        <ColorPalette
                            value={buttonHoverBackgroundColor}
                            onChange={(value) => setAttributes({ buttonHoverBackgroundColor: value })}
                        />
                        <p>{__('Button Hover Text Color', 'xgcta')}</p>
                        <ColorPalette
                            value={buttonHoverTextColor}
                            onChange={(value) => setAttributes({ buttonHoverTextColor: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Button Management', 'xgcta')} initialOpen={false}>
                        {buttons.map((button, index) => (
                            <div key={button.id} style={{ marginBottom: '15px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                                <h4>{__('Button', 'xgcta')} {index + 1}</h4>
                                <TextControl
                                    label={__('Button Text', 'xgcta')}
                                    value={button.text}
                                    onChange={(value) => updateButton(index, 'text', value)}
                                />
                                <TextControl
                                    label={__('Button URL', 'xgcta')}
                                    value={button.url}
                                    onChange={(value) => updateButton(index, 'url', value)}
                                />
                                {buttons.length > 1 && (
                                    <Button
                                        isDestructive
                                        onClick={() => removeButton(index)}
                                        style={{ marginTop: '5px' }}
                                    >
                                        {__('Remove Button', 'xgcta')}
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button isPrimary onClick={addButton}>
                            {__('Add Button', 'xgcta')}
                        </Button>
                    </PanelBody>

                    <PanelBody title={__('Spacing', 'xgcta')} initialOpen={false}>
                        <h4>{__('Container Padding', 'xgcta')}</h4>
                        <RangeControl
                            label={__('Top', 'xgcta')}
                            value={containerPadding.top}
                            onChange={(value) => setAttributes({ containerPadding: { ...containerPadding, top: value } })}
                            min={10}
                            max={60}
                        />
                        <RangeControl
                            label={__('Right', 'xgcta')}
                            value={containerPadding.right}
                            onChange={(value) => setAttributes({ containerPadding: { ...containerPadding, right: value } })}
                            min={10}
                            max={60}
                        />
                        <RangeControl
                            label={__('Bottom', 'xgcta')}
                            value={containerPadding.bottom}
                            onChange={(value) => setAttributes({ containerPadding: { ...containerPadding, bottom: value } })}
                            min={10}
                            max={60}
                        />
                        <RangeControl
                            label={__('Left', 'xgcta')}
                            value={containerPadding.left}
                            onChange={(value) => setAttributes({ containerPadding: { ...containerPadding, left: value } })}
                            min={10}
                            max={60}
                        />
                        <h4>{__('Container Margin', 'xgcta')}</h4>
                        <RangeControl
                            label={__('Top', 'xgcta')}
                            value={containerMargin.top}
                            onChange={(value) => setAttributes({ containerMargin: { ...containerMargin, top: value } })}
                            min={0}
                            max={100}
                        />
                        <RangeControl
                            label={__('Right', 'xgcta')}
                            value={containerMargin.right}
                            onChange={(value) => setAttributes({ containerMargin: { ...containerMargin, right: value } })}
                            min={-50}
                            max={50}
                        />
                        <RangeControl
                            label={__('Bottom', 'xgcta')}
                            value={containerMargin.bottom}
                            onChange={(value) => setAttributes({ containerMargin: { ...containerMargin, bottom: value } })}
                            min={0}
                            max={100}
                        />
                        <RangeControl
                            label={__('Left', 'xgcta')}
                            value={containerMargin.left}
                            onChange={(value) => setAttributes({ containerMargin: { ...containerMargin, left: value } })}
                            min={-50}
                            max={50}
                        />
                    </PanelBody>
                </InspectorControls>
                
                <div {...blockProps}>
                    <div 
                        className={`xgcta-floatingbar-container xgcta-floatingbar-layout--${layout} xgcta-floatingbar-content--${contentAlignment} xgcta-floatingbar-buttons--${buttonAlignment} xgcta-floatingbar-mobile--${mobileLayout} xgcta-floatingbar-mobile-align--${mobileAlignment}`}
                        style={containerStyle}
                    >
                        <div className="xgcta-floatingbar-content">
                            <RichText
                                tagName="h4"
                                className="xgcta-floatingbar-title"
                                style={titleStyle}
                                value={showEmoji ? `${emoji} ${title.replace(/^[^\w\s<]+\s*/, '')}` : title.replace(/^[^\w\s<]+\s*/, '')}
                                onChange={(value) => {
                                    const cleanValue = showEmoji ? value.replace(emoji, '').trim() : value;
                                    setAttributes({ title: cleanValue });
                                }}
                                placeholder={__('Enter title...', 'xgcta')}
                                allowedFormats={['core/bold', 'core/italic']}
                            />
                            <RichText
                                tagName="div"
                                className="xgcta-floatingbar-description"
                                style={descriptionStyle}
                                value={description}
                                onChange={(value) => setAttributes({ description: value })}
                                placeholder={__('Enter description...', 'xgcta')}
                                multiline="p"
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                            />
                        </div>
                        <div className="xgcta-floatingbar-action">
                            {buttons.map((button, index) => (
                                <a 
                                    key={button.id} 
                                    href={button.url}
                                    className="xgcta-floatingbar-btn"
                                    style={buttonStyle}
                                    onClick={(e) => e.preventDefault()}
                                >
                                    {button.text}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </>
        );
    },
    save: ({ attributes }) => {
        const { 
            showEmoji,
            emoji,
            emojiSize,
            title,
            titleColor,
            titleFontSize,
            highlightColor,
            description,
            descriptionColor,
            descriptionFontSize,
            descriptionOpacity,
            buttons,
            buttonBackgroundColor,
            buttonTextColor,
            buttonHoverBackgroundColor,
            buttonHoverTextColor,
            buttonFontSize,
            buttonPadding,
            buttonBorderRadius,
            buttonGap,
            backgroundColor,
            backgroundGradient,
            useGradient,
            containerPadding,
            containerMargin,
            contentGap,
            layout,
            contentAlignment,
            buttonAlignment,
            contentMinWidth,
            mobileLayout,
            mobileAlignment
        } = attributes;
        
        const blockProps = useBlockProps.save();

        const containerStyle = {
            background: useGradient ? backgroundGradient : backgroundColor,
            padding: `${containerPadding.top}px ${containerPadding.right}px ${containerPadding.bottom}px ${containerPadding.left}px`,
            margin: `${containerMargin.top}px ${containerMargin.right}px ${containerMargin.bottom}px ${containerMargin.left}px`,
            gap: `${contentGap}px`,
            '--highlight-color': highlightColor,
            '--button-bg': buttonBackgroundColor,
            '--button-color': buttonTextColor,
            '--button-hover-bg': buttonHoverBackgroundColor,
            '--button-hover-color': buttonHoverTextColor,
            '--button-gap': `${buttonGap}px`,
            '--button-border-radius': `${buttonBorderRadius}px`,
            '--button-font-size': `${buttonFontSize}px`,
            '--button-padding': `${buttonPadding.top}px ${buttonPadding.right}px ${buttonPadding.bottom}px ${buttonPadding.left}px`,
            '--content-min-width': `${contentMinWidth}px`
        };

        const emojiStyle = {
            fontSize: `${emojiSize}px`
        };

        const titleStyle = {
            color: titleColor,
            fontSize: `${titleFontSize}px`
        };

        const descriptionStyle = {
            color: descriptionColor,
            fontSize: `${descriptionFontSize}px`,
            opacity: descriptionOpacity
        };

        const displayTitle = showEmoji ? `${emoji} ${title}` : title;

        return (
            <div {...blockProps}>
                <div 
                    className={`xgcta-floatingbar-container xgcta-floatingbar-layout--${layout} xgcta-floatingbar-content--${contentAlignment} xgcta-floatingbar-buttons--${buttonAlignment} xgcta-floatingbar-mobile--${mobileLayout} xgcta-floatingbar-mobile-align--${mobileAlignment}`}
                    style={containerStyle}
                >
                    <div className="xgcta-floatingbar-content">
                        <h4 className="xgcta-floatingbar-title" style={titleStyle}>
                            {showEmoji && <span className="xgcta-floatingbar-emoji" style={emojiStyle}>{emoji}</span>}
                            <span dangerouslySetInnerHTML={{ __html: title }} />
                        </h4>
                        <RichText.Content 
                            tagName="div"
                            className="xgcta-floatingbar-description"
                            style={descriptionStyle}
                            value={description || "<p>Enter your description here...</p>"}
                        />
                    </div>
                    <div className="xgcta-floatingbar-action">
                        {buttons.map((button) => (
                            <a 
                                key={button.id} 
                                href={button.url}
                                className="xgcta-floatingbar-btn"
                            >
                                {button.text}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        );
    }
});