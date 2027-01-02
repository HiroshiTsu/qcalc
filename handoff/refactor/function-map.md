# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,190、ページの関数の一番上の関数 1,843、共有の変数（let）118。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25126 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33639 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32634 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26561 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5977 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34564 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30256 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24870 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28016 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15150 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37496 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18576 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27231 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23955 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9975 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21259 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35724 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22948 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22031 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18799 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12520 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23747 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32227 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28463 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19363 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35415 | 146 | tools | 0480-tools-1.js |
| revShells | 18055 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18319 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5275 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15870 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12690 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2907 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1947 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1768 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11716 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1954 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2465 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28644 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9100 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28787 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32506 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1951 | 63 | 2 | keepLine, releaseKept |
| histSel | 1928 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1956 | 8 | 2 | liveCell, liveCellOff |
| page | 2232 | 8 | 2 | setPage, settingsChanged |
| sugData | 13881 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1930 | 5 | 2 | memAdd, memOp |
| backupTip | 39713 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1928 | 4 | 2 | closeNews, showNews |
| fromBand | 1957 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5899 | 4 | 2 | commit, commitWork |
| stopping | 5899 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39778 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1956 | 2 | 2 | liveCell, liveCellOff |
| refitT | 956 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1042 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3717 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5899 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13202 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13881 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38396 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39018 | 1 | 2 | fileSaved, saveText |
| S | 1005 | 80 | 1 | openSettings |
| NF | 1074 | 46 | 1 | applyNumFmt |
| commaMode | 1074 | 32 | 1 | applyNumFmt |
| engineReady | 3717 | 13 | 1 | tryEngine |
| ansNos | 1786 | 10 | 1 | setAnsNos |
| PRO | 1326 | 6 | 1 | proChanged |
| dualKeys | 2465 | 6 | 1 | applyDualKeys |
| rpnKeys | 2420 | 5 | 1 | buildKeypad |
| digitsSeen | 29665 | 4 | 1 | digitsMark |
| histQuery | 1928 | 3 | 1 | closeHistSearch |
| histReveal | 1960 | 3 | 1 | revealHistLine |
| histTouching | 1970 | 3 | 1 | histTouchEnd |
| pinch | 2081 | 3 | 1 | bindPinch |
| engineName | 37908 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2579 | 2 | 1 | progBand |
| rpnEl | 2779 | 2 | 1 | rpnPaint |
| previewTimer | 3717 | 2 | 1 | exprChanged |
| busyTimer | 5899 | 2 | 1 | commitWork |
| flashTimer | 6270 | 2 | 1 | flashRecorded |
| iRad | 16285 | 2 | 1 | computeCurveSolid |
| engineError | 37908 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 956 | 1 | 1 | applyTextSize |
| tapRef | 1954 | 1 | 1 | insertResult |
| liveRes | 1955 | 1 | 1 | showPreview |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 934 | 1 | — | 0040-settings.js |
| clampText | 935 | 1 | — | 0040-settings.js |
| textFactor | 936 | 1 | — | 0040-settings.js |
| textScale | 937 | 1 | — | 0040-settings.js |
| histScale | 938 | 1 | — | 0040-settings.js |
| wrapMode | 946 | 1 | — | 0040-settings.js |
| wrapChars | 947 | 1 | — | 0040-settings.js |
| applyWrap | 948 | 5 | — | 0040-settings.js |
| applyTextSize | 957 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 973 | 5 | refitT | 0040-settings.js |
| setTextFactor | 980 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1056 | 4 | — | 0050-number-format.js |
| localeFormat | 1063 | 11 | — | 0050-number-format.js |
| groupLike | 1081 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1096 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1138 | 14 | — | 0050-number-format.js |
| isDigit | 1152 | 1 | — | 0050-number-format.js |
| dotInComma | 1154 | 1 | — | 0050-number-format.js |
| ungroupDots | 1160 | 5 | — | 0050-number-format.js |
| unApart | 1168 | 1 | — | 0050-number-format.js |
| toInternal | 1169 | 12 | — | 0050-number-format.js |
| basedPoint | 1182 | 1 | — | 0050-number-format.js |
| toDisplay | 1187 | 1 | — | 0050-number-format.js |
| answerDisplay | 1189 | 1 | — | 0050-number-format.js |
| withSigns | 1190 | 7 | — | 0050-number-format.js |
| displayed | 1197 | 8 | — | 0050-number-format.js |
| mathSource | 1222 | 13 | — | 0050-number-format.js |
| commaMath | 1236 | 17 | — | 0050-number-format.js |
| decSign | 1254 | 1 | — | 0050-number-format.js |
| digitSpaces | 1257 | 1 | — | 0050-number-format.js |
| barsProblem | 1261 | 5 | — | 0050-number-format.js |
| givenExpr | 1268 | 4 | — | 0050-number-format.js |
| formatProblem | 1273 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1327 | 8 | — | 0060-pro.js |
| proOffered | 1335 | 1 | — | 0060-pro.js |
| hasPro | 1336 | 1 | — | 0060-pro.js |
| proGate | 1407 | 6 | — | 0060-pro.js |
| maxPrecision | 1413 | 1 | — | 0060-pro.js |
| try3dLeft | 1423 | 4 | — | 0060-pro.js |
| can3d | 1427 | 1 | — | 0060-pro.js |
| may3d | 1429 | 1 | — | 0060-pro.js |
| open3dOk | 1431 | 6 | — | 0060-pro.js |
| startTry3d | 1437 | 6 | — | 0060-pro.js |
| endTry3d | 1444 | 7 | — | 0060-pro.js |
| showTry3d | 1451 | 1 | — | 0060-pro.js |
| trycadLeft | 1456 | 1 | — | 0060-pro.js |
| trycadMark | 1460 | 1 | — | 0060-pro.js |
| trycadWasOn | 1461 | 1 | — | 0060-pro.js |
| cadOk | 1462 | 12 | — | 0060-pro.js |
| endTrycad | 1474 | 6 | — | 0060-pro.js |
| left3d | 1482 | 6 | — | 0060-pro.js |
| reviewApi | 1512 | 4 | — | 0060-pro.js |
| reviewRec | 1516 | 1 | — | 0060-pro.js |
| installTime | 1524 | 6 | — | 0060-pro.js |
| reviewWhy | 1531 | 22 | — | 0060-pro.js |
| reviewMoment | 1554 | 6 | — | 0060-pro.js |
| askReview | 1560 | 6 | — | 0060-pro.js |
| reviewNote | 1566 | 1 | — | 0060-pro.js |
| noteUse | 1572 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1577 | 9 | — | 0060-pro.js |
| reviewDone | 1587 | 7 | — | 0060-pro.js |
| decimalsOnly | 1601 | 1 | — | 0060-pro.js |
| withFraction | 1603 | 1 | — | 0060-pro.js |
| optsFor | 1604 | 4 | — | 0060-pro.js |
| addNotes | 1611 | 4 | — | 0060-pro.js |
| exactBeside | 1618 | 4 | — | 0060-pro.js |
| plainerForms | 1622 | 19 | — | 0060-pro.js |
| engineOpts | 1641 | 7 | — | 0060-pro.js |
| timeLimit | 1673 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1691 | 14 | — | 0070-history.js |
| histLineCheck | 1733 | 16 | — | 0070-history.js |
| validAnsNo | 1749 | 1 | — | 0070-history.js |
| histNoOf | 1767 | 1 | — | 0070-history.js |
| numberLines | 1770 | 6 | histNo | 0070-history.js |
| ansSkip | 1785 | 1 | — | 0070-history.js |
| setAnsNos | 1794 | 4 | ansNos | 0070-history.js |
| ansOf | 1800 | 13 | — | 0070-history.js |
| ansFollowHistory | 1815 | 9 | — | 0070-history.js |
| ansOfNow | 1825 | 7 | — | 0070-history.js |
| keepAsAns | 1834 | 15 | — | 0070-history.js |
| ansAgain | 1849 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1872 | 6 | — | 0070-history.js |
| ansNowAt | 1879 | 6 | — | 0070-history.js |
| toAsk | 1900 | 1 | — | 0070-history.js |
| askUses | 1901 | 16 | — | 0070-history.js |
| saveHistoryNow | 1918 | 1 | — | 0070-history.js |
| trimHistory | 1921 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1980 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1986 | 1 | — | 0080-elements-1.js |
| histUser | 1987 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1988 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2014 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2055 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2061 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2082 | 1 | — | 0080-elements-1.js |
| pinchApply | 2085 | 9 | — | 0080-elements-1.js |
| freezeLong | 2098 | 9 | — | 0080-elements-1.js |
| thawLong | 2107 | 1 | — | 0080-elements-1.js |
| bindPinch | 2108 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2218 | 1 | — | 0080-elements-1.js |
| makeKey | 2257 | 50 | — | 0080-elements-1.js |
| bindPress | 2310 | 25 | — | 0080-elements-1.js |
| openVarPop | 2338 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2351 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2357 | 1 | — | 0080-elements-1.js |
| symPage | 2361 | 23 | — | 0080-elements-1.js |
| symFindKey | 2386 | 1 | — | 0080-elements-1.js |
| openSymFind | 2387 | 14 | — | 0080-elements-1.js |
| symFields | 2403 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2421 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2467 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2490 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2491 | 12 | — | 0080-elements-1.js |
| setPage | 2503 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2516 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2529 | 9 | — | 0080-elements-1.js |
| progOn | 2549 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2550 | 4 | — | 0080-elements-1.js |
| progType | 2555 | 7 | — | 0080-elements-1.js |
| progInt | 2563 | 5 | — | 0080-elements-1.js |
| progParts | 2568 | 11 | — | 0080-elements-1.js |
| progBand | 2580 | 10 | progEl | 0080-elements-1.js |
| progSave | 2590 | 1 | — | 0080-elements-1.js |
| rpnClean | 2606 | 10 | — | 0080-elements-1.js |
| rpnItem | 2617 | 8 | — | 0080-elements-1.js |
| rpnLine | 2626 | 1 | — | 0080-elements-1.js |
| rpnFill | 2628 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2635 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2642 | 1 | — | 0080-elements-1.js |
| rpnSave | 2644 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2645 | 1 | — | 0080-elements-1.js |
| rpnKey | 2649 | 7 | — | 0080-elements-1.js |
| rpnArg | 2659 | 14 | — | 0080-elements-1.js |
| rpnWork | 2676 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2686 | 1 | — | 0080-elements-1.js |
| rpnTake | 2687 | 16 | — | 0080-elements-1.js |
| rpnOp | 2703 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2728 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2739 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2750 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2756 | 7 | — | 0080-elements-1.js |
| rpnShown | 2767 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2780 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2809 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2812 | 6 | — | 0080-elements-1.js |
| progRefresh | 2819 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2824 | 37 | — | 0080-elements-1.js |
| stepArrow | 2864 | 1 | — | 0080-elements-1.js |
| setExpr | 2899 | 5 | — | 0080-elements-1.js |
| nfOpts | 2908 | 1 | — | 0080-elements-1.js |
| tgt | 2912 | 1 | — | 0080-elements-1.js |
| boxed | 2912 | 1 | — | 0080-elements-1.js |
| targetChanged | 2915 | 1 | — | 0080-elements-1.js |
| boxSelected | 2917 | 1 | — | 0080-elements-1.js |
| stepOver | 2919 | 1 | — | 0080-elements-1.js |
| insert | 2920 | 41 | — | 0080-elements-1.js |
| naturalKey | 2966 | 17 | — | 0080-elements-1.js |
| naturalMove | 2985 | 11 | — | 0080-elements-1.js |
| mlOn | 3004 | 1 | — | 0080-elements-1.js |
| mlSetup | 3014 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3045 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3047 | 1 | — | 0080-elements-1.js |
| mlFromField | 3051 | 23 | — | 0080-elements-1.js |
| mlPlain | 3074 | 5 | — | 0080-elements-1.js |
| mlChanged | 3081 | 9 | — | 0080-elements-1.js |
| mlText | 3090 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3091 | 2 | — | 0080-elements-1.js |
| mlWords | 3094 | 5 | — | 0080-elements-1.js |
| mlInsert | 3100 | 15 | — | 0080-elements-1.js |
| mlAction | 3116 | 8 | — | 0080-elements-1.js |
| action | 3124 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3215 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3329 | 14 | — | 0080-elements-1.js |
| autosize | 3343 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3365 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3372 | 15 | — | 0080-elements-1.js |
| revealX | 3387 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3410 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3449 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3450 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3486 | 1 | — | 0086-key-modes.js |
| kmParen | 3488 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3494 | 5 | — | 0086-key-modes.js |
| kmBuild | 3499 | 12 | — | 0086-key-modes.js |
| firstModes | 3520 | 5 | — | 0086-key-modes.js |
| kmTitle | 3533 | 1 | — | 0086-key-modes.js |
| kmChoose | 3534 | 5 | — | 0086-key-modes.js |
| kmSet | 3539 | 5 | — | 0086-key-modes.js |
| kmSync | 3545 | 24 | — | 0086-key-modes.js |
| kmLeave | 3570 | 1 | — | 0086-key-modes.js |
| focusExpr | 3571 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3585 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3605 | 9 | — | 0090-elements-2.js |
| givenRead | 3621 | 61 | — | 0090-elements-2.js |
| stopped | 3683 | 1 | — | 0090-elements-2.js |
| partOnly | 3685 | 14 | — | 0090-elements-2.js |
| leftOver | 3700 | 4 | — | 0090-elements-2.js |
| normalizeField | 3707 | 7 | — | 0090-elements-2.js |
| draftNow | 3719 | 1 | — | 0090-elements-2.js |
| syncTyping | 3760 | 1 | — | 0090-elements-2.js |
| widthsNow | 3765 | 1 | — | 0090-elements-2.js |
| exprChanged | 3768 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3792 | 1 | — | 0090-elements-2.js |
| asRead | 3793 | 1 | — | 0090-elements-2.js |
| treeProblem | 3816 | 30 | — | 0090-elements-2.js |
| isOpen | 3847 | 1 | — | 0090-elements-2.js |
| updateMathView | 3851 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3884 | 9 | — | 0090-elements-2.js |
| mathMarks | 3896 | 9 | — | 0090-elements-2.js |
| naturalSource | 3911 | 8 | — | 0090-elements-2.js |
| revealAt | 3919 | 10 | — | 0090-elements-2.js |
| revealIn | 3930 | 5 | — | 0090-elements-2.js |
| inputNotes | 3981 | 72 | — | 0090-elements-2.js |
| withNotes | 4055 | 10 | — | 0090-elements-2.js |
| previewFor | 4067 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4092 | 9 | — | 0090-elements-2.js |
| previewRefs | 4104 | 9 | — | 0090-elements-2.js |
| stopPreview | 4115 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4116 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4155 | 17 | — | 0090-elements-2.js |
| resultOf | 4174 | 1 | — | 0090-elements-2.js |
| shownText | 4175 | 6 | — | 0090-elements-2.js |
| displayResult | 4181 | 7 | — | 0090-elements-2.js |
| typedAgain | 4192 | 5 | — | 0090-elements-2.js |
| copyResultText | 4197 | 5 | — | 0090-elements-2.js |
| latexOf | 4205 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4239 | 20 | — | 0090-elements-2.js |
| ungroupText | 4261 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4267 | 4 | — | 0090-elements-2.js |
| resultText | 4271 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4282 | 40 | — | 0090-elements-2.js |
| supText | 4335 | 1 | — | 0090-elements-2.js |
| topApprox | 4337 | 13 | — | 0090-elements-2.js |
| answerWords | 4353 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4361 | 1 | — | 0090-elements-2.js |
| solved | 4362 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4365 | 1 | — | 0090-elements-2.js |
| resultLines | 4375 | 7 | — | 0090-elements-2.js |
| hasUnits | 4383 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4391 | 7 | — | 0090-elements-2.js |
| numberNodes | 4401 | 41 | — | 0090-elements-2.js |
| plainInto | 4443 | 14 | — | 0090-elements-2.js |
| groupText | 4463 | 14 | — | 0090-elements-2.js |
| mathWords | 4481 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4545 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4576 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4613 | 13 | — | 0090-elements-2.js |
| showResult | 4627 | 9 | — | 0090-elements-2.js |
| nearFit | 4636 | 12 | — | 0090-elements-2.js |
| showOnly | 4648 | 20 | — | 0090-elements-2.js |
| showReply | 4668 | 1 | — | 0090-elements-2.js |
| fitLines | 4671 | 37 | — | 0090-elements-2.js |
| isMathWord | 4711 | 1 | — | 0090-elements-2.js |
| mathResult | 4714 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4929 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4930 | 6 | — | 0090-elements-2.js |
| argName | 5016 | 8 | — | 0090-elements-2.js |
| argNames | 5024 | 1 | — | 0090-elements-2.js |
| kindText | 5025 | 7 | — | 0090-elements-2.js |
| lineMessage | 5035 | 1 | — | 0090-elements-2.js |
| localMessage | 5036 | 1 | — | 0090-elements-2.js |
| engineMessage | 5037 | 16 | — | 0090-elements-2.js |
| sayable | 5061 | 1 | — | 0090-elements-2.js |
| POLE | 5062 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5063 | 1 | — | 0090-elements-2.js |
| typedCall | 5065 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5069 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5080 | 1 | — | 0100-giac-1.js |
| casKind | 5084 | 4 | — | 0100-giac-1.js |
| lateReply | 5088 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5090 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5103 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5104 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5114 | 7 | — | 0100-giac-1.js |
| casHint | 5122 | 13 | — | 0100-giac-1.js |
| casLoad | 5138 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5142 | 9 | — | 0100-giac-1.js |
| casFailText | 5153 | 1 | — | 0100-giac-1.js |
| casPlain | 5160 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5161 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5166 | 6 | — | 0100-giac-1.js |
| casChecks | 5175 | 1 | — | 0100-giac-1.js |
| casSame | 5176 | 1 | — | 0100-giac-1.js |
| casClose | 5176 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5177 | 1 | — | 0100-giac-1.js |
| casCheck | 5177 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5184 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5214 | 21 | — | 0100-giac-1.js |
| casAngled | 5240 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5246 | 16 | — | 0100-giac-1.js |
| casSigned | 5265 | 9 | — | 0100-giac-1.js |
| casTry | 5275 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5423 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5446 | 65 | — | 0100-giac-1.js |
| whyNone | 5512 | 6 | — | 0100-giac-1.js |
| topArgs | 5519 | 10 | — | 0100-giac-1.js |
| orderNote | 5531 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5534 | 1 | — | 0100-giac-1.js |
| engineForm | 5535 | 1 | — | 0100-giac-1.js |
| exactAgain | 5546 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5557 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5595 | 15 | — | 0100-giac-1.js |
| quantityName | 5610 | 1 | — | 0100-giac-1.js |
| dimText | 5612 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5624 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5634 | 11 | — | 0100-giac-1.js |
| targetOf | 5646 | 19 | — | 0100-giac-1.js |
| dimSum | 5666 | 1 | — | 0100-giac-1.js |
| powersOf | 5667 | 1 | — | 0100-giac-1.js |
| sourceOf | 5669 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5688 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5689 | 1 | — | 0100-giac-1.js |
| otherKind | 5690 | 1 | — | 0100-giac-1.js |
| nearKind | 5693 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5751 | 25 | — | 0100-giac-1.js |
| showPreview | 5784 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5794 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5795 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5796 | 39 | — | 0100-giac-1.js |
| inchHint | 5838 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5852 | 1 | — | 0100-giac-1.js |
| symbolNote | 5855 | 21 | — | 0100-giac-1.js |
| inNote | 5877 | 4 | — | 0100-giac-1.js |
| inchNote | 5881 | 10 | — | 0100-giac-1.js |
| cutMessage | 5892 | 6 | — | 0100-giac-1.js |
| STARTING | 5899 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5914 | 1 | — | 0100-giac-1.js |
| fieldStep | 5915 | 1 | — | 0100-giac-1.js |
| later | 5916 | 1 | — | 0100-giac-1.js |
| waits | 5917 | 1 | — | 0100-giac-1.js |
| commit | 5938 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5957 | 5 | — | 0100-giac-1.js |
| unanswered | 5964 | 7 | — | 0100-giac-1.js |
| exactCame | 5974 | 3 | — | 0100-giac-1.js |
| commitWork | 5977 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6262 | 1 | — | 0100-giac-1.js |
| keptStale | 6263 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6267 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6271 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6282 | 11 | — | 0100-giac-1.js |
| keepLine | 6293 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6334 | 20 | — | 0100-giac-1.js |
| releaseKept | 6356 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6389 | 1 | — | 0100-giac-1.js |
| keptCut | 6396 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6447 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6472 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6505 | 16 | — | 0100-giac-1.js |
| definitionKept | 6523 | 23 | — | 0100-giac-1.js |
| definitionMade | 6546 | 11 | — | 0100-giac-1.js |
| setInput | 6557 | 13 | — | 0100-giac-1.js |
| hasAns | 6576 | 1 | — | 0110-giac-2.js |
| ansResolved | 6577 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6598 | 7 | — | 0110-giac-2.js |
| announce | 6630 | 7 | — | 0110-giac-2.js |
| formBoxes | 6660 | 1 | — | 0110-giac-2.js |
| cfRow | 6662 | 1 | — | 0110-giac-2.js |
| cfCol | 6663 | 1 | — | 0110-giac-2.js |
| cfOp | 6664 | 1 | — | 0110-giac-2.js |
| cfBig | 6665 | 1 | — | 0110-giac-2.js |
| cfT | 6666 | 1 | — | 0110-giac-2.js |
| cfLbl | 6667 | 1 | — | 0110-giac-2.js |
| textWidth | 6767 | 1 | — | 0110-giac-2.js |
| cfTeX | 6769 | 1 | — | 0110-giac-2.js |
| renderTeX | 6770 | 4 | — | 0110-giac-2.js |
| scanBox | 6778 | 11 | — | 0110-giac-2.js |
| boxText | 6790 | 5 | — | 0110-giac-2.js |
| asUnknown | 6798 | 5 | — | 0110-giac-2.js |
| formUnknown | 6806 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6808 | 9 | — | 0110-giac-2.js |
| formVar | 6818 | 5 | — | 0110-giac-2.js |
| formValue | 6823 | 10 | — | 0110-giac-2.js |
| eqNames | 6834 | 4 | — | 0110-giac-2.js |
| countEq | 6838 | 1 | — | 0110-giac-2.js |
| formProblems | 6840 | 36 | — | 0110-giac-2.js |
| formMissing | 6877 | 9 | — | 0110-giac-2.js |
| openForm | 6887 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7010 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7072 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7096 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7146 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7150 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7185 | 7 | — | 0110-giac-2.js |
| showCellPos | 7192 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7197 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7226 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7236 | 1 | — | 0110-giac-2.js |
| buildEquations | 7237 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7271 | 2 | — | 0110-giac-2.js |
| removeEquation | 7273 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7284 | 6 | — | 0110-giac-2.js |
| eqSide | 7291 | 5 | — | 0110-giac-2.js |
| solveExpr | 7296 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7310 | 4 | — | 0110-giac-2.js |
| closeForm | 7314 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7326 | 4 | — | 0110-giac-2.js |
| focusBox | 7333 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7342 | 11 | — | 0110-giac-2.js |
| formEnter | 7356 | 17 | — | 0110-giac-2.js |
| formChanged | 7373 | 68 | — | 0110-giac-2.js |
| revealResult | 7445 | 14 | — | 0110-giac-2.js |
| formInsert | 7460 | 16 | — | 0110-giac-2.js |
| formCalculate | 7476 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7509 | 8 | — | 0110-giac-2.js |
| formRestore | 7517 | 8 | — | 0110-giac-2.js |
| formRemember | 7526 | 19 | — | 0110-giac-2.js |
| keepDraft | 7548 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7553 | 5 | — | 0110-giac-2.js |
| formStep | 7559 | 14 | — | 0110-giac-2.js |
| formClear | 7573 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7584 | 23 | — | 0110-giac-2.js |
| matrixCells | 7608 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7618 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7631 | 8 | — | 0110-giac-2.js |
| tableIn | 7648 | 18 | — | 0110-giac-2.js |
| splitRow | 7666 | 1 | — | 0110-giac-2.js |
| pasteValue | 7682 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7690 | 10 | — | 0110-giac-2.js |
| pastedValues | 7701 | 7 | — | 0110-giac-2.js |
| pastedCells | 7709 | 8 | — | 0110-giac-2.js |
| pasteText | 7719 | 6 | — | 0110-giac-2.js |
| clipApi | 7728 | 1 | — | 0110-giac-2.js |
| clipShow | 7731 | 4 | — | 0110-giac-2.js |
| clipLook | 7735 | 8 | — | 0110-giac-2.js |
| clipPaste | 7743 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7756 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7825 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7834 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7863 | 27 | — | 0110-giac-2.js |
| parseBlock | 7891 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7905 | 21 | — | 0110-giac-2.js |
| formPaste | 7926 | 28 | — | 0110-giac-2.js |
| splitTop | 7956 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7967 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8010 | 9 | — | 0110-giac-2.js |
| hasX | 8025 | 1 | — | 0110-giac-2.js |
| r6 | 8026 | 1 | — | 0110-giac-2.js |
| eqVars | 8027 | 4 | — | 0110-giac-2.js |
| formGraphable | 8031 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8051 | 12 | — | 0110-giac-2.js |
| around | 8063 | 1 | — | 0110-giac-2.js |
| pairText | 8065 | 1 | — | 0110-giac-2.js |
| formGraph | 8066 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8150 | 11 | — | 0120-giac-3.js |
| plotSystem | 8162 | 15 | — | 0120-giac-3.js |
| matrixRows | 8188 | 15 | — | 0120-giac-3.js |
| graphRoute | 8203 | 39 | — | 0120-giac-3.js |
| graphOf | 8242 | 23 | — | 0120-giac-3.js |
| graphLabel | 8266 | 2 | — | 0120-giac-3.js |
| plottable | 8273 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8285 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8302 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8309 | 1 | — | 0120-giac-3.js |
| beforeClose | 8311 | 4 | — | 0120-giac-3.js |
| selectBox | 8317 | 17 | — | 0120-giac-3.js |
| firstPart | 8336 | 1 | — | 0120-giac-3.js |
| referenceParts | 8350 | 1 | — | 0120-giac-3.js |
| referenceText | 8351 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8352 | 1 | — | 0120-giac-3.js |
| lineRefs | 8354 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8355 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8382 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8404 | 1 | — | 0120-giac-3.js |
| asValue | 8407 | 1 | — | 0120-giac-3.js |
| refsPut | 8409 | 23 | — | 0120-giac-3.js |
| putAns | 8438 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8449 | 1 | — | 0120-giac-3.js |
| isOwnName | 8460 | 1 | — | 0120-giac-3.js |
| ansApart | 8461 | 1 | — | 0120-giac-3.js |
| ansFixed | 8462 | 12 | — | 0120-giac-3.js |
| ansNot | 8474 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8489 | 1 | — | 0120-giac-3.js |
| hasConstant | 8522 | 4 | — | 0120-giac-3.js |
| madeFunction | 8527 | 1 | — | 0120-giac-3.js |
| rowValue | 8529 | 10 | — | 0120-giac-3.js |
| wrapValue | 8544 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8547 | 7 | — | 0120-giac-3.js |
| roundHowText | 8555 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8561 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8567 | 1 | — | 0120-giac-3.js |
| sureZeros | 8572 | 6 | — | 0120-giac-3.js |
| endsOf | 8579 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8583 | 1 | — | 0120-giac-3.js |
| farFrom | 8585 | 8 | — | 0120-giac-3.js |
| halfUlp | 8594 | 1 | — | 0120-giac-3.js |
| keptValue | 8602 | 11 | — | 0120-giac-3.js |
| applyUnc | 8615 | 1 | — | 0120-giac-3.js |
| settlePM | 8620 | 1 | — | 0120-giac-3.js |
| settleUnc | 8625 | 24 | — | 0120-giac-3.js |
| pmRight | 8666 | 1 | — | 0120-giac-3.js |
| lossKind | 8667 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8682 | 1 | — | 0120-giac-3.js |
| lossFound | 8686 | 18 | — | 0120-giac-3.js |
| settleLoss | 8706 | 35 | — | 0120-giac-3.js |
| lossPreview | 8743 | 6 | — | 0120-giac-3.js |
| decParts | 8751 | 1 | — | 0120-giac-3.js |
| sigDigits | 8753 | 1 | — | 0120-giac-3.js |
| roundSig | 8755 | 1 | — | 0120-giac-3.js |
| decAgree | 8757 | 1 | — | 0120-giac-3.js |
| curPrecision | 8759 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8763 | 1 | — | 0120-giac-3.js |
| ansBack | 8779 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8796 | 1 | — | 0120-giac-3.js |
| bigGet | 8802 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8805 | 1 | — | 0120-giac-3.js |
| bigTried | 8806 | 1 | — | 0120-giac-3.js |
| hpGet | 8807 | 1 | — | 0120-giac-3.js |
| selUnc | 8811 | 5 | — | 0120-giac-3.js |
| lineUsable | 8817 | 1 | — | 0120-giac-3.js |
| refApprox | 8819 | 7 | — | 0120-giac-3.js |
| refineRefs | 8830 | 36 | — | 0120-giac-3.js |
| askExact | 8876 | 8 | — | 0120-giac-3.js |
| askValue | 8884 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8900 | 23 | — | 0120-giac-3.js |
| knowSure | 8925 | 26 | — | 0120-giac-3.js |
| sureRefs | 8952 | 6 | — | 0120-giac-3.js |
| lineAgain | 8963 | 1 | — | 0120-giac-3.js |
| ungrouped | 8964 | 1 | — | 0120-giac-3.js |
| bigExact | 8965 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9006 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9018 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9024 | 4 | — | 0120-giac-3.js |
| insertResult | 9029 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9067 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9076 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9078 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9084 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9085 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9093 | 1 | — | 0120-giac-3.js |
| renderHistory | 9101 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9140 | 6 | — | 0120-giac-3.js |
| drawOlder | 9146 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9163 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9167 | 12 | — | 0120-giac-3.js |
| seenExpr | 9180 | 1 | — | 0120-giac-3.js |
| historyItem | 9182 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9247 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9273 | 16 | — | 0120-giac-3.js |
| oneItems | 9296 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9297 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9298 | 11 | — | 0120-giac-3.js |
| oneLines | 9309 | 19 | — | 0120-giac-3.js |
| edgeFade | 9330 | 6 | — | 0120-giac-3.js |
| fadeSel | 9340 | 1 | — | 0120-giac-3.js |
| fadesIn | 9341 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9354 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9367 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9401 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9423 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9424 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9432 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9467 | 1 | — | 0120-giac-3.js |
| historyMenu | 9468 | 93 | — | 0120-giac-3.js |
| functionOfX | 9563 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9572 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9587 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9646 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9656 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9668 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9683 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9688 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9701 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9703 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9716 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9719 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9740 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9746 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9747 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9754 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9784 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9785 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9789 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9808 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9927 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9975 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10164 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10227 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10262 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10283 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11397 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11411 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11414 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11420 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11421 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11438 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11442 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11443 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11455 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11465 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11527 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11567 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11700 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11737 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11744 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11745 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11757 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11758 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11759 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11760 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11766 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11795 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11802 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11814 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11823 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11839 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11893 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11934 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11943 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11952 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11961 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11971 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11987 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11995 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12001 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12017 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12021 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12033 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12034 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12036 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12039 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12045 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12061 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12062 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12064 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12071 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12092 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12103 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12114 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12137 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12147 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12157 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12164 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12172 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12173 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12222 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12226 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12238 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12292 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12304 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12322 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12323 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12324 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12324 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12324 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12328 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12339 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12340 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12346 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12363 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12370 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12381 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12389 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12417 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12419 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12433 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12448 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12481 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12495 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12502 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12503 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12515 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12520 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12682 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12693 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12711 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12720 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12741 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12747 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12768 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12774 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12784 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12799 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12832 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12837 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12876 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12904 | 4 | — | 0150-a-line-of-the.js |
| layers | 12908 | 17 | — | 0150-a-line-of-the.js |
| panel | 12927 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12972 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13047 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13078 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13095 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13146 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13176 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13203 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13208 | 14 | — | 0160-examples.js |
| runStarter | 13222 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13232 | 1 | — | 0160-examples.js |
| useExample | 13374 | 4 | — | 0160-examples.js |
| openExamples | 13378 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13414 | 8 | — | 0170-catalogs.js |
| readCatalog | 13429 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13495 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13503 | 7 | — | 0170-catalogs.js |
| catName | 13551 | 1 | — | 0170-catalogs.js |
| openCatalog | 13721 | 67 | — | 0170-catalogs.js |
| localName | 13793 | 8 | — | 0170-catalogs.js |
| catalogRow | 13801 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13841 | 6 | — | 0170-catalogs.js |
| argSep | 13849 | 1 | — | 0170-catalogs.js |
| syntaxText | 13850 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13861 | 4 | — | 0170-catalogs.js |
| useItem | 13865 | 5 | — | 0170-catalogs.js |
| unitText | 13908 | 5 | — | 0170-catalogs.js |
| loadSugData | 13913 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13920 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13948 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13964 | 15 | — | 0170-catalogs.js |
| unitsIn | 13981 | 14 | — | 0170-catalogs.js |
| unitNote | 13995 | 1 | — | 0170-catalogs.js |
| conversionChips | 14035 | 13 | — | 0170-catalogs.js |
| nameChips | 14050 | 40 | — | 0170-catalogs.js |
| ownChips | 14091 | 7 | — | 0170-catalogs.js |
| unitCategory | 14099 | 4 | — | 0170-catalogs.js |
| showSuggest | 14103 | 11 | — | 0170-catalogs.js |
| applySuggest | 14115 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14141 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14183 | 62 | — | 0170-catalogs.js |
| argContext | 14251 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14269 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14306 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14340 | 1 | — | 0180-plot.js |
| topParts | 14342 | 12 | — | 0180-plot.js |
| topEquals | 14355 | 9 | — | 0180-plot.js |
| polarText | 14365 | 1 | — | 0180-plot.js |
| lineItems | 14367 | 28 | — | 0180-plot.js |
| equal2dKey | 14399 | 1 | — | 0180-plot.js |
| equal2dFor | 14400 | 9 | — | 0180-plot.js |
| plotItems | 14409 | 7 | — | 0180-plot.js |
| itemDefines | 14419 | 1 | — | 0180-plot.js |
| boxKind | 14434 | 1 | — | 0180-plot.js |
| tRange | 14436 | 1 | — | 0180-plot.js |
| sampleCurve | 14438 | 28 | — | 0180-plot.js |
| marchCells | 14468 | 48 | — | 0180-plot.js |
| gridAxis | 14516 | 1 | — | 0180-plot.js |
| computeImplicit | 14518 | 50 | — | 0180-plot.js |
| implicitWindow | 14569 | 8 | — | 0180-plot.js |
| shownExpr | 14580 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14592 | 1 | — | 0190-sliders.js |
| fkLetters | 14595 | 4 | — | 0190-sliders.js |
| sliderLetters | 14599 | 10 | — | 0190-sliders.js |
| withSliders | 14610 | 4 | — | 0190-sliders.js |
| sliderOf | 14617 | 9 | — | 0190-sliders.js |
| sliderSet | 14626 | 5 | — | 0190-sliders.js |
| sliderValues | 14631 | 5 | — | 0190-sliders.js |
| sliderShown | 14636 | 1 | — | 0190-sliders.js |
| sliderBox | 14639 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14767 | 22 | — | 0190-sliders.js |
| sliderGif | 14791 | 39 | — | 0190-sliders.js |
| frameWithBand | 14831 | 12 | — | 0190-sliders.js |
| closedCurve | 14845 | 6 | — | 0190-sliders.js |
| selfCrossings | 14857 | 35 | — | 0190-sliders.js |
| crossesItself | 14892 | 40 | — | 0190-sliders.js |
| polarCover | 14941 | 42 | — | 0190-sliders.js |
| overlapShare | 14983 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15023 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15054 | 1 | — | 0190-sliders.js |
| curveValue | 15055 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15076 | 23 | — | 0190-sliders.js |
| computeCurves | 15099 | 12 | — | 0190-sliders.js |
| curvesBox | 15112 | 8 | — | 0190-sliders.js |
| drawCurves | 15120 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15140 | 10 | — | 0190-sliders.js |
| openPlot | 15150 | 213 | — | 0190-sliders.js |
| openPlotWith | 15371 | 30 | — | 0190-sliders.js |
| askEngine | 15406 | 4 | — | 0190-sliders.js |
| askNumber | 15415 | 4 | — | 0190-sliders.js |
| askText | 15421 | 1 | — | 0190-sliders.js |
| withoutC | 15425 | 8 | — | 0190-sliders.js |
| applyPending | 15434 | 45 | — | 0190-sliders.js |
| compute | 15493 | 100 | — | 0190-sliders.js |
| autoView | 15593 | 50 | — | 0190-sliders.js |
| ctlRoom | 15644 | 4 | — | 0190-sliders.js |
| withoutRoom | 15649 | 5 | — | 0190-sliders.js |
| gifRoom | 15655 | 5 | — | 0190-sliders.js |
| niceStep | 15660 | 6 | — | 0190-sliders.js |
| fmt | 15667 | 7 | — | 0190-sliders.js |
| gridValues | 15676 | 8 | — | 0190-sliders.js |
| viewOk | 15685 | 4 | — | 0190-sliders.js |
| draw | 15689 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15800 | 27 | — | 0190-sliders.js |
| shortValue | 15829 | 10 | — | 0190-sliders.js |
| zoom | 15839 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15870 | 134 | — | 0190-sliders.js |
| showPoint | 16004 | 22 | — | 0190-sliders.js |
| setItems | 16027 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16059 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16107 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16108 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16113 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16132 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16136 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16137 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16152 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16181 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16195 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16220 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16288 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16289 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16291 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16295 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16307 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16321 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16327 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16336 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16362 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16380 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16404 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16416 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16425 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16430 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16438 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16458 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16481 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16489 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16491 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16505 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16531 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16533 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16539 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16561 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16563 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16583 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16606 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16612 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16620 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16642 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16673 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16679 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16689 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16721 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16741 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16743 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16753 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16771 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16779 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16788 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16818 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16830 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16843 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16845 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16850 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16856 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16857 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16859 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16860 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16867 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16877 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16885 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16937 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16958 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16963 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16971 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16986 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17018 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17087 | 65 | — | 0230-area.js |
| syncAreaBox | 17153 | 8 | — | 0230-area.js |
| setAreaOpen | 17163 | 11 | — | 0230-area.js |
| revToggled | 17176 | 11 | — | 0230-area.js |
| revFailed | 17195 | 6 | — | 0230-area.js |
| revLit | 17201 | 1 | — | 0230-area.js |
| revTo3d | 17202 | 25 | — | 0230-area.js |
| revHint | 17229 | 13 | — | 0230-area.js |
| revReady | 17244 | 7 | — | 0230-area.js |
| buildShapes | 17255 | 27 | — | 0230-area.js |
| buildShapes2d | 17282 | 1 | — | 0230-area.js |
| drawShape2d | 17285 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17297 | 23 | — | 0230-area.js |
| areaG | 17320 | 1 | — | 0230-area.js |
| areaTyped | 17324 | 1 | — | 0230-area.js |
| areaPairChanged | 17325 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17397 | 16 | — | 0230-area.js |
| findCrossings | 17417 | 52 | — | 0230-area.js |
| crossingsOver | 17472 | 12 | — | 0230-area.js |
| short | 17485 | 1 | — | 0230-area.js |
| splitRoots | 17487 | 8 | — | 0230-area.js |
| computeArea | 17498 | 12 | — | 0230-area.js |
| areaNotDrawn | 17511 | 10 | — | 0230-area.js |
| areaKey | 17522 | 4 | — | 0230-area.js |
| showAreaMode | 17526 | 7 | — | 0230-area.js |
| setAreaMode | 17533 | 11 | — | 0230-area.js |
| revealArea | 17545 | 9 | — | 0230-area.js |
| computeAreaOnly | 17555 | 95 | — | 0230-area.js |
| seriesY | 17652 | 11 | — | 0230-area.js |
| drawArea | 17663 | 88 | — | 0230-area.js |
| fmtK | 17752 | 5 | — | 0230-area.js |
| revState | 17758 | 4 | — | 0230-area.js |
| revUndoable | 17762 | 12 | — | 0230-area.js |
| revRestore | 17774 | 7 | — | 0230-area.js |
| revOpen | 17782 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17801 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17802 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17804 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17809 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17821 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17824 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17837 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17852 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17901 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17908 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17915 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17926 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17949 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17970 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17984 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17994 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17998 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18053 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18055 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18201 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18228 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18319 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18465 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18497 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18510 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18526 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18527 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18529 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18541 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18554 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18561 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18565 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18576 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18782 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18799 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18965 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18983 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18986 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19010 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19030 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19037 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19062 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19075 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19141 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19254 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19289 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19302 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19332 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19354 | 1 | — | 0260-volume.js |
| shapeTo3d | 19356 | 7 | — | 0260-volume.js |
| buildVolume3d | 19363 | 146 | — | 0260-volume.js |
| volumeAuto | 19511 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19523 | 7 | — | 0260-volume.js |
| drawSphere | 19532 | 26 | — | 0260-volume.js |
| clearVolume | 19559 | 8 | — | 0260-volume.js |
| setVolumeShade | 19569 | 15 | — | 0260-volume.js |
| solidNow | 19592 | 7 | — | 0260-volume.js |
| showSolidValues | 19599 | 17 | — | 0260-volume.js |
| solidRefresh | 19617 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19622 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19629 | 30 | — | 0260-volume.js |
| volumeSetup | 19660 | 10 | — | 0260-volume.js |
| realRegion | 19680 | 10 | — | 0260-volume.js |
| findRealRegion | 19690 | 58 | — | 0260-volume.js |
| signChanges | 19749 | 9 | — | 0260-volume.js |
| polar | 19758 | 1 | — | 0260-volume.js |
| regionExpr | 19761 | 6 | — | 0260-volume.js |
| regionNumeric | 19769 | 10 | — | 0260-volume.js |
| regionDigits | 19780 | 1 | — | 0260-volume.js |
| regionExact | 19786 | 1 | — | 0260-volume.js |
| regionIntegral | 19789 | 8 | — | 0260-volume.js |
| aboutValue | 19798 | 1 | — | 0260-volume.js |
| computeVolume | 19801 | 32 | — | 0260-volume.js |
| encOffer | 19836 | 9 | — | 0260-volume.js |
| computeSurface | 19847 | 71 | — | 0260-volume.js |
| encD | 19941 | 1 | — | 0260-volume.js |
| encGrid | 19943 | 5 | — | 0260-volume.js |
| encParts | 19949 | 22 | — | 0260-volume.js |
| encEdge | 19973 | 14 | — | 0260-volume.js |
| nearSimples | 19988 | 12 | — | 0260-volume.js |
| nearSimple | 20000 | 1 | — | 0260-volume.js |
| shiftSq | 20002 | 1 | — | 0260-volume.js |
| encValues | 20004 | 1 | — | 0260-volume.js |
| encRound | 20006 | 39 | — | 0260-volume.js |
| encRect | 20047 | 33 | — | 0260-volume.js |
| encSum | 20082 | 28 | — | 0260-volume.js |
| encNumeric | 20112 | 6 | — | 0260-volume.js |
| encText | 20119 | 12 | — | 0260-volume.js |
| encExpr | 20133 | 13 | — | 0260-volume.js |
| encIntegral | 20148 | 20 | — | 0260-volume.js |
| encRegion | 20171 | 34 | — | 0260-volume.js |
| computeEnclosed | 20206 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20296 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20297 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20310 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20322 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20343 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20345 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20445 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20518 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20535 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20535 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20537 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20545 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20560 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20568 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20574 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20609 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20619 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20631 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20715 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20721 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20730 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20809 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20811 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20820 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20845 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20876 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20942 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20962 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20975 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20986 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20987 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20993 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21051 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21052 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21052 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21053 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21054 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21055 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21056 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21093 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21107 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21108 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21114 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21138 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21147 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21182 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21189 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21192 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21199 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21217 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21224 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21252 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21258 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21259 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21449 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21462 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21512 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21520 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21536 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21570 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21588 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21589 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21596 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21602 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21614 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21619 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21634 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21653 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21674 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21724 | 10 | — | 0290-3d-plot-1.js |
| labText | 21735 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21738 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21739 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21750 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21765 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21770 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21789 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21804 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21833 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21835 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21837 | 1 | — | 0290-3d-plot-1.js |
| digits | 21839 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21849 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21853 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21860 | 29 | — | 0290-3d-plot-1.js |
| digText | 21890 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21899 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21901 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21903 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21907 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21919 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21999 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22008 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22024 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22031 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22206 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22233 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22262 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22283 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22295 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22308 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22321 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22379 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22382 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22411 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22489 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22520 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22561 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22606 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22613 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22619 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22628 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22633 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22639 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22640 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22641 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22645 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22646 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22647 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22655 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22707 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22731 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22788 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22818 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22851 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22875 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22882 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22941 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22948 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23159 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23178 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23221 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23224 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23225 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23227 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23231 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23237 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23352 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23401 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23421 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23556 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23569 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23626 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23747 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23912 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23955 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24156 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24177 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24179 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24190 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24209 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24240 | 1 | — | 0310-3d-plot-3.js |
| pp | 24242 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24245 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24252 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24262 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24269 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24307 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24347 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24355 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24362 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24392 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24394 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24401 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24418 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24432 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24507 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24622 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24692 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24721 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24774 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24799 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24858 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24870 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25122 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25126 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25913 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25926 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25947 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25978 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26198 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26199 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26201 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26210 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26211 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26215 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26223 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26224 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26230 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26241 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26242 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26255 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26288 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26302 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26322 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26345 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26369 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26389 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26406 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26411 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26417 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26431 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26432 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26457 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26483 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26497 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26521 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26534 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26561 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27105 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27111 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27115 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27116 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27117 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27123 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27142 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27200 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27204 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27210 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27218 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27231 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27436 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27493 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27496 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27499 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27500 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27501 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27527 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27534 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27546 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27555 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27575 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27598 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27604 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27608 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27627 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27665 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27709 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27743 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27745 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27746 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27752 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27754 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27766 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27779 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27791 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27802 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27821 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27834 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27856 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27863 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27875 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27880 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27925 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27953 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27968 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28016 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28264 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28289 | 14 | — | 0380-user-definitions.js |
| noteNames | 28304 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28323 | 8 | — | 0380-user-definitions.js |
| noArgument | 28332 | 1 | — | 0380-user-definitions.js |
| savedForm | 28334 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28339 | 30 | — | 0380-user-definitions.js |
| renameDef | 28373 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28384 | 5 | — | 0380-user-definitions.js |
| defsNow | 28440 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28446 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28462 | 1 | — | 0380-user-definitions.js |
| openDefs | 28463 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28618 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28626 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28645 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28680 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28691 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28692 | 5 | — | 0400-history-search-selection.js |
| againFor | 28700 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28707 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28714 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28724 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28728 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28776 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28788 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28809 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28821 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28834 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28847 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28848 | 32 | — | 0400-history-search-selection.js |
| selKey | 28885 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28886 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28910 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28935 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28943 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28972 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28979 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28993 | 15 | — | 0400-history-search-selection.js |
| putSum | 29009 | 35 | — | 0400-history-search-selection.js |
| selMore | 29044 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29082 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29087 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29099 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29100 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29116 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29125 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29163 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29177 | 7 | — | 0410-memory-keys.js |
| showMemory | 29184 | 12 | — | 0410-memory-keys.js |
| memOp | 29202 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29222 | 1 | — | 0410-memory-keys.js |
| memRecall | 29231 | 3 | — | 0410-memory-keys.js |
| memAdd | 29236 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29310 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29315 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29330 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29348 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29363 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29380 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29385 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29402 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29412 | 5 | — | 0420-what-is-new.js |
| CARDS | 29419 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29430 | 5 | — | 0420-what-is-new.js |
| closeNews | 29437 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29438 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29482 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29505 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29506 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29509 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29520 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29522 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29550 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29556 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29564 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29569 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29578 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29628 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29630 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29646 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29656 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29666 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29674 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29676 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29697 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29719 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29737 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29746 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29763 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29766 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29772 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29781 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29791 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29802 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29827 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29831 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29838 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29859 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29860 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29874 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29880 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29886 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29901 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30005 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30012 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30040 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30046 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30055 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30062 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30069 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30075 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30080 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30085 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30086 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30087 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30096 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30101 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30112 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30119 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30143 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30146 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30160 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30161 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30170 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30201 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30211 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30216 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30219 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30222 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30226 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30237 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30256 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30510 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30527 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30529 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30537 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30541 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30548 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30557 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30564 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30571 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30594 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30595 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30599 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30611 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30625 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30687 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30720 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30807 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30824 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30829 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30835 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30873 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30875 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30877 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30880 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30887 | 1 | — | 0440-everyday-calculations.js |
| grown | 30890 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30895 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31009 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31011 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31051 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31058 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31060 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31061 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31070 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31076 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31077 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31082 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31099 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31100 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31104 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31164 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31172 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31179 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31194 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31258 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31357 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31431 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31482 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31559 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31603 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31613 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31675 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31682 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31684 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31704 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31705 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31706 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31708 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31711 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31712 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31758 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31773 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31777 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31783 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31789 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31836 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31852 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31854 | 5 | — | 0460-statistics-1.js |
| statNum | 31860 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31875 | 5 | — | 0460-statistics-1.js |
| statVal | 31884 | 4 | — | 0460-statistics-1.js |
| statPlain | 31896 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31907 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31919 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31931 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31944 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31951 | 4 | — | 0460-statistics-1.js |
| statMedian | 31961 | 1 | — | 0460-statistics-1.js |
| statSum | 31965 | 5 | — | 0460-statistics-1.js |
| statDevs | 31972 | 4 | — | 0460-statistics-1.js |
| statOne | 31977 | 17 | — | 0460-statistics-1.js |
| allSame | 31997 | 1 | — | 0460-statistics-1.js |
| statLine | 32000 | 17 | — | 0460-statistics-1.js |
| statR2 | 32020 | 9 | — | 0460-statistics-1.js |
| statModels | 32030 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32155 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32169 | 1 | — | 0460-statistics-1.js |
| notePut | 32170 | 1 | — | 0460-statistics-1.js |
| noteSum | 32171 | 1 | — | 0460-statistics-1.js |
| cellPut | 32174 | 1 | — | 0460-statistics-1.js |
| cellSum | 32175 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32176 | 21 | — | 0460-statistics-1.js |
| slipKey | 32225 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32227 | 155 | — | 0460-statistics-1.js |
| importDecode | 32399 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32417 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32438 | 7 | — | 0460-statistics-1.js |
| importParse | 32446 | 33 | — | 0460-statistics-1.js |
| importFailText | 32479 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32493 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32508 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32584 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32608 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32614 | 2 | — | 0460-statistics-1.js |
| noteWord | 32618 | 1 | — | 0460-statistics-1.js |
| noteUses | 32620 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32634 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33347 | 9 | — | 0470-statistics-2.js |
| DISTS | 33357 | 7 | — | 0470-statistics-2.js |
| distCheck | 33366 | 7 | — | 0470-statistics-2.js |
| distPdf | 33374 | 14 | — | 0470-statistics-2.js |
| distMoments | 33409 | 7 | — | 0470-statistics-2.js |
| distRange | 33416 | 8 | — | 0470-statistics-2.js |
| distExpr | 33430 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33445 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33465 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33508 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33536 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33552 | 8 | — | 0470-statistics-2.js |
| tickNum | 33560 | 1 | — | 0470-statistics-2.js |
| binStep | 33564 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33575 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33577 | 1 | — | 0470-statistics-2.js |
| statsNow | 33583 | 1 | — | 0470-statistics-2.js |
| statsWith | 33590 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33602 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33625 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33639 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34395 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34401 | 5 | — | 0470-statistics-2.js |
| unitKind | 34419 | 1 | — | 0470-statistics-2.js |
| convUnits | 34422 | 1 | — | 0470-statistics-2.js |
| unitShort | 34424 | 1 | — | 0470-statistics-2.js |
| unitName | 34426 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34428 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34429 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34431 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34433 | 4 | — | 0470-statistics-2.js |
| plainText | 34443 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34445 | 6 | — | 0470-statistics-2.js |
| currencySign | 34452 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34459 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34465 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34467 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34470 | 1 | — | 0470-statistics-2.js |
| unitParts | 34472 | 13 | — | 0470-statistics-2.js |
| unitWords | 34486 | 1 | — | 0470-statistics-2.js |
| unitFind | 34488 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34510 | 33 | — | 0470-statistics-2.js |
| openConverter | 34545 | 5 | — | 0470-statistics-2.js |
| convertPane | 34557 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34564 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35028 | 7 | — | 0480-tools-1.js |
| toolTexts | 35040 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35053 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35062 | 4 | — | 0480-tools-1.js |
| toolMoment | 35071 | 1 | — | 0480-tools-1.js |
| toolCopy | 35072 | 1 | — | 0480-tools-1.js |
| toolKeep | 35073 | 1 | — | 0480-tools-1.js |
| toolMemo | 35075 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35076 | 1 | — | 0480-tools-1.js |
| itApi | 35077 | 8 | — | 0480-tools-1.js |
| loadCAD | 35086 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35092 | 4 | — | 0480-tools-1.js |
| cadApi | 35096 | 12 | — | 0480-tools-1.js |
| openCAD | 35108 | 4 | — | 0480-tools-1.js |
| pickCad | 35114 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35139 | 8 | — | 0480-tools-1.js |
| cadArrived | 35147 | 26 | — | 0480-tools-1.js |
| loadAR | 35174 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35177 | 4 | — | 0480-tools-1.js |
| arApi | 35183 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35190 | 3 | — | 0480-tools-1.js |
| loadTech | 35196 | 4 | — | 0480-tools-1.js |
| jsonOf | 35200 | 1 | — | 0480-tools-1.js |
| techApi | 35201 | 23 | — | 0480-tools-1.js |
| openTech | 35224 | 3 | — | 0480-tools-1.js |
| openToolLine | 35228 | 1 | — | 0480-tools-1.js |
| itKindOf | 35233 | 17 | — | 0480-tools-1.js |
| itWork | 35250 | 4 | — | 0480-tools-1.js |
| itPreview | 35255 | 8 | — | 0480-tools-1.js |
| itCommit | 35264 | 13 | — | 0480-tools-1.js |
| updateItBand | 35280 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35296 | 3 | — | 0480-tools-1.js |
| useTool | 35299 | 12 | — | 0480-tools-1.js |
| toolRow | 35311 | 5 | — | 0480-tools-1.js |
| openTools | 35317 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35387 | 2 | — | 0480-tools-1.js |
| PV | 35390 | 23 | — | 0480-tools-1.js |
| PHYS | 35415 | 146 | — | 0480-tools-1.js |
| typedSig | 35563 | 8 | — | 0480-tools-1.js |
| sigRound | 35575 | 17 | — | 0480-tools-1.js |
| unitShow | 35593 | 1 | — | 0480-tools-1.js |
| supNum | 35594 | 1 | — | 0480-tools-1.js |
| unitDim | 35597 | 8 | — | 0480-tools-1.js |
| closedExpr | 35608 | 1 | — | 0480-tools-1.js |
| physValue | 35609 | 16 | — | 0480-tools-1.js |
| physParse | 35626 | 6 | — | 0480-tools-1.js |
| physAsk | 35645 | 1 | — | 0480-tools-1.js |
| physGate | 35647 | 25 | — | 0480-tools-1.js |
| physSolve | 35672 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35724 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35921 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35922 | 1 | — | 0480-tools-1.js |
| prRng | 35925 | 5 | — | 0480-tools-1.js |
| prGcd | 35930 | 1 | — | 0480-tools-1.js |
| prQ | 35931 | 1 | — | 0480-tools-1.js |
| prQtext | 35932 | 1 | — | 0480-tools-1.js |
| prPoly | 35935 | 9 | — | 0480-tools-1.js |
| prMake | 35945 | 75 | — | 0480-tools-1.js |
| prSteps | 36021 | 1 | — | 0480-tools-1.js |
| prAsk | 36022 | 6 | — | 0480-tools-1.js |
| prAnswer | 36029 | 8 | — | 0480-tools-1.js |
| prParts | 36038 | 7 | — | 0480-tools-1.js |
| prJudge | 36046 | 23 | — | 0480-tools-1.js |
| prHint | 36070 | 11 | — | 0480-tools-1.js |
| prRedo | 36081 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36082 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36083 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36087 | 2 | — | 0480-tools-1.js |
| prIsIT | 36089 | 1 | — | 0480-tools-1.js |
| prSub | 36090 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36091 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36092 | 76 | — | 0480-tools-1.js |
| prAskIT | 36168 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36194 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36206 | 18 | — | 0480-tools-1.js |
| prHintIT | 36225 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36253 | 32 | — | 0480-tools-1.js |
| itGoName | 36401 | 6 | — | 0490-tools-2.js |
| itGo | 36407 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36412 | 23 | — | 0490-tools-2.js |
| openITIndex | 36435 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36449 | 13 | — | 0490-tools-2.js |
| prPrint | 36462 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36472 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36582 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36666 | 1 | — | 0490-tools-2.js |
| cardOf | 36675 | 1 | — | 0490-tools-2.js |
| levelName | 36676 | 1 | — | 0490-tools-2.js |
| openLearn | 36677 | 31 | — | 0490-tools-2.js |
| cardGraph | 36709 | 37 | — | 0490-tools-2.js |
| cardExample | 36750 | 18 | — | 0490-tools-2.js |
| cardSection | 36768 | 1 | — | 0490-tools-2.js |
| symLearned | 36785 | 1 | — | 0490-tools-2.js |
| symDictInto | 36786 | 25 | — | 0490-tools-2.js |
| symExample | 36815 | 7 | — | 0490-tools-2.js |
| symSlider | 36823 | 28 | — | 0490-tools-2.js |
| openSymCard | 36852 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36879 | 33 | — | 0490-tools-2.js |
| openCard | 36913 | 35 | — | 0490-tools-2.js |
| autoArgs | 36949 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36950 | 27 | — | 0490-tools-2.js |
| keyWhere | 36981 | 8 | — | 0490-tools-2.js |
| howShown | 36989 | 1 | — | 0490-tools-2.js |
| howGo | 36990 | 1 | — | 0490-tools-2.js |
| howRow | 36991 | 9 | — | 0490-tools-2.js |
| cardForLine | 37001 | 24 | — | 0490-tools-2.js |
| cardKeys | 37026 | 1 | — | 0490-tools-2.js |
| cardHow | 37031 | 7 | — | 0490-tools-2.js |
| lsE | 37039 | 1 | — | 0490-tools-2.js |
| lsS | 37040 | 1 | — | 0490-tools-2.js |
| ownText | 37042 | 1 | — | 0490-tools-2.js |
| lessonFill | 37053 | 10 | — | 0490-tools-2.js |
| prHow | 37065 | 1 | — | 0490-tools-2.js |
| unitSheet | 37068 | 10 | — | 0490-tools-2.js |
| newestLine | 37081 | 1 | — | 0490-tools-2.js |
| openToolId | 37082 | 1 | — | 0490-tools-2.js |
| open3dTry | 37084 | 7 | — | 0490-tools-2.js |
| needLine | 37091 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37092 | 36 | — | 0490-tools-2.js |
| openAppCard | 37128 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37147 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37152 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37160 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37170 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37204 | 8 | — | 0500-lists.js |
| openLists | 37212 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37236 | 2 | — | 0510-result-actions.js |
| copyActs | 37238 | 1 | — | 0510-result-actions.js |
| valueSheet | 37239 | 6 | — | 0510-result-actions.js |
| resultSheet | 37253 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37266 | 7 | — | 0510-result-actions.js |
| keepResult | 37281 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37291 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37472 | 24 | — | 0520-settings.js |
| openSettings | 37496 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37705 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37747 | 1 | — | 0520-settings.js |
| updateChips | 37748 | 12 | — | 0520-settings.js |
| fitBar | 37768 | 6 | — | 0520-settings.js |
| fitEntry | 37793 | 33 | — | 0520-settings.js |
| fieldInSight | 37828 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37838 | 10 | — | 0520-settings.js |
| precisionOther | 37849 | 6 | — | 0520-settings.js |
| cycle | 37855 | 7 | — | 0520-settings.js |
| quickNow | 37866 | 1 | — | 0520-settings.js |
| quickSheet | 37867 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37889 | 6 | — | 0520-settings.js |
| saveSettings | 37900 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37918 | 5 | — | 0530-about.js |
| shareApp | 37924 | 6 | — | 0530-about.js |
| sendFeedback | 37932 | 9 | — | 0530-about.js |
| openAbout | 37941 | 53 | — | 0530-about.js |
| loadLicenses | 37995 | 10 | — | 0530-about.js |
| openLicenses | 38005 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38034 | 1 | — | 0540-pro.js |
| proPrompt | 38040 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38077 | 5 | — | 0540-pro.js |
| openTerms | 38085 | 1 | — | 0540-pro.js |
| cautionLine | 38091 | 4 | — | 0540-pro.js |
| joinSentences | 38096 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38101 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38113 | 1 | — | 0540-pro.js |
| PRO_LINE | 38115 | 24 | — | 0540-pro.js |
| PRO_INFO | 38140 | 32 | — | 0540-pro.js |
| proFeatures | 38176 | 7 | — | 0540-pro.js |
| proIco | 38206 | 6 | — | 0540-pro.js |
| freeFeatures | 38213 | 6 | — | 0540-pro.js |
| openPro | 38219 | 7 | — | 0540-pro.js |
| proStrip | 38230 | 18 | — | 0540-pro.js |
| fillPro | 38248 | 78 | — | 0540-pro.js |
| buyPro | 38326 | 4 | — | 0540-pro.js |
| restorePro | 38330 | 5 | — | 0540-pro.js |
| proChanged | 38336 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38352 | 30 | — | 0550-export.js |
| plainNumber | 38387 | 4 | — | 0550-export.js |
| clearHistImport | 38399 | 4 | histImport | 0550-export.js |
| importHistory | 38403 | 6 | histImport | 0550-export.js |
| csvContext | 38424 | 6 | — | 0550-export.js |
| readContext | 38430 | 13 | — | 0550-export.js |
| mapSnapshot | 38443 | 1 | — | 0550-export.js |
| fitFormOk | 38448 | 1 | — | 0550-export.js |
| histArith | 38449 | 1 | — | 0550-export.js |
| histValueOk | 38450 | 1 | — | 0550-export.js |
| saysExact | 38453 | 1 | — | 0550-export.js |
| keptValueOk | 38454 | 1 | — | 0550-export.js |
| histDec | 38462 | 1 | — | 0550-export.js |
| histValueCell | 38481 | 1 | — | 0550-export.js |
| histSolFits | 38484 | 9 | — | 0550-export.js |
| histValueFits | 38496 | 21 | — | 0550-export.js |
| histToolFromFile | 38521 | 15 | — | 0550-export.js |
| exprForm | 38540 | 1 | — | 0550-export.js |
| histKeyExpr | 38541 | 1 | — | 0550-export.js |
| histFromComma | 38543 | 7 | — | 0550-export.js |
| histFromFile | 38554 | 6 | — | 0550-export.js |
| histExprFromFile | 38563 | 4 | — | 0550-export.js |
| histMinute | 38569 | 1 | — | 0550-export.js |
| histFileSame | 38582 | 23 | — | 0550-export.js |
| histAnswerKey | 38608 | 6 | — | 0550-export.js |
| histSameLine | 38617 | 2 | — | 0550-export.js |
| renumberRead | 38623 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38638 | 6 | — | 0550-export.js |
| parseHistoryFile | 38645 | 102 | — | 0550-export.js |
| histCsvKey | 38773 | 1 | — | 0550-export.js |
| readHistoryFile | 38782 | 85 | histPinned | 0550-export.js |
| historyFileText | 38871 | 1 | — | 0550-export.js |
| exportHistory | 38874 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38898 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38903 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38911 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38921 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38927 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38936 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38954 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38984 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39007 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39019 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39030 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39071 | 7 | — | 0570-back-pause.js |
| resetKeys | 39082 | 5 | — | 0570-back-pause.js |
| resetSheet | 39087 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39112 | 12 | — | 0570-back-pause.js |
| undoReady | 39126 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39130 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39132 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39135 | 7 | — | 0570-back-pause.js |
| resetAll | 39142 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39172 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39181 | 23 | — | 0570-back-pause.js |
| defsOf | 39204 | 1 | — | 0570-back-pause.js |
| namesGone | 39206 | 10 | — | 0570-back-pause.js |
| putBackLater | 39219 | 7 | — | 0570-back-pause.js |
| lostSheet | 39228 | 10 | — | 0570-back-pause.js |
| resetUndo | 39238 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39299 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39308 | 4 | — | 0570-back-pause.js |
| plainObj | 39312 | 1 | — | 0570-back-pause.js |
| keptInner | 39314 | 1 | — | 0570-back-pause.js |
| nameOk | 39316 | 1 | — | 0570-back-pause.js |
| textOk | 39317 | 1 | — | 0570-back-pause.js |
| defVarOk | 39318 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39319 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39322 | 2 | — | 0570-back-pause.js |
| backupValue | 39325 | 57 | — | 0570-back-pause.js |
| backupCheck | 39385 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39434 | 4 | — | 0570-back-pause.js |
| utf8Size | 39459 | 10 | — | 0570-back-pause.js |
| megabytes | 39469 | 1 | — | 0570-back-pause.js |
| groupedInt | 39470 | 1 | — | 0570-back-pause.js |
| backupOver | 39472 | 35 | — | 0570-back-pause.js |
| backupData | 39508 | 24 | — | 0570-back-pause.js |
| backupExport | 39532 | 31 | — | 0570-back-pause.js |
| backupSaved | 39564 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39578 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39596 | 13 | — | 0570-back-pause.js |
| backupArrived | 39610 | 7 | — | 0570-back-pause.js |
| backupSheet | 39618 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39648 | 1 | — | 0570-back-pause.js |
| defineEach | 39650 | 13 | — | 0570-back-pause.js |
| backupApply | 39663 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39714 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39715 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39748 | 3 | — | 0580-boot.js |
| activeSkin | 39751 | 1 | — | 0580-boot.js |
| skinFace | 39753 | 6 | — | 0580-boot.js |
| openSettingAt | 39760 | 8 | — | 0580-boot.js |
| openThemes | 39769 | 5 | — | 0580-boot.js |
| closeSkinTip | 39779 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39780 | 21 | skinTip | 0580-boot.js |
| tellBars | 39804 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39814 | 7 | — | 0580-boot.js |
| addKeyHint | 39822 | 4 | — | 0580-boot.js |
| syncKeyHints | 39826 | 6 | — | 0580-boot.js |
| fitKeyHints | 39834 | 13 | — | 0580-boot.js |
| applyTheme | 39848 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39879 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39904 | 18 | — | 0580-boot.js |
| chooseLanguage | 39925 | 5 | — | 0580-boot.js |
| langAutoLabel | 39931 | 5 | — | 0580-boot.js |
| langAutoNote | 39936 | 1 | — | 0580-boot.js |
| setLanguage | 39937 | 27 | — | 0580-boot.js |
| laterScript | 39993 | 23 | — | 0580-boot.js |
| holdTaps | 40018 | 18 | — | 0580-boot.js |
| readKatex | 40037 | 19 | — | 0580-boot.js |
| wordsMoved | 40060 | 7 | — | 0580-boot.js |
| afterStart | 40067 | 1 | — | 0580-boot.js |
| boot | 40068 | 38 | — | 0580-boot.js |
| startEngine | 40108 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40110 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40157 | 7 | — | 0580-boot.js |
