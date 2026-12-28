# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,451、ページの関数の一番上の関数 1,810、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24836 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33015 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32033 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26256 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5789 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33938 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24580 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27711 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29836 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14906 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36797 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18288 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26926 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23665 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9768 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20971 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35087 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22658 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21743 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18511 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12286 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23457 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31626 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28140 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19075 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34782 | 146 | tools | 0480-tools-1.js |
| revShells | 17767 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18031 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5085 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15610 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12456 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1903 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2898 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1724 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11510 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1910 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2403 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28321 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8878 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2865 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28434 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31905 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1907 | 61 | 2 | keepLine, releaseKept |
| histSel | 1884 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1912 | 8 | 2 | liveCell, liveCellOff |
| page | 2194 | 8 | 2 | setPage, settingsChanged |
| sugData | 13648 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1886 | 5 | 2 | memAdd, memOp |
| backupTip | 38996 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1884 | 4 | 2 | closeNews, showNews |
| fromBand | 1913 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5711 | 4 | 2 | commit, commitWork |
| stopping | 5711 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39061 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1884 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1912 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1983 | 2 | 2 | autoFold, foldKeys |
| refitT | 879 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 963 | 1 | 2 | openSettings, saveSettings |
| livePending | 1911 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3628 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5711 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 12969 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13648 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37690 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38304 | 1 | 2 | fileSaved, saveText |
| S | 928 | 81 | 1 | openSettings |
| NF | 995 | 46 | 1 | applyNumFmt |
| commaMode | 995 | 30 | 1 | applyNumFmt |
| engineReady | 3628 | 13 | 1 | tryEngine |
| ansNos | 1742 | 10 | 1 | setAnsNos |
| PRO | 1282 | 6 | 1 | proChanged |
| dualKeys | 2403 | 6 | 1 | applyDualKeys |
| keysFolded | 2447 | 6 | 1 | foldKeys |
| rpnKeys | 2358 | 5 | 1 | buildKeypad |
| histTouching | 1926 | 4 | 1 | histTouchEnd |
| digitsSeen | 29252 | 4 | 1 | digitsMark |
| histReveal | 1916 | 3 | 1 | revealHistLine |
| pinch | 2043 | 3 | 1 | bindPinch |
| engineName | 37202 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1911 | 2 | 1 | showPreview |
| progEl | 2575 | 2 | 1 | progBand |
| rpnEl | 2775 | 2 | 1 | rpnPaint |
| previewTimer | 3628 | 2 | 1 | exprChanged |
| busyTimer | 5711 | 2 | 1 | commitWork |
| flashTimer | 6082 | 2 | 1 | flashRecorded |
| iRad | 16021 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 857 | 1 | — | 0040-settings.js |
| clampText | 858 | 1 | — | 0040-settings.js |
| textFactor | 859 | 1 | — | 0040-settings.js |
| textScale | 860 | 1 | — | 0040-settings.js |
| histScale | 861 | 1 | — | 0040-settings.js |
| wrapMode | 869 | 1 | — | 0040-settings.js |
| wrapChars | 870 | 1 | — | 0040-settings.js |
| applyWrap | 871 | 5 | — | 0040-settings.js |
| applyTextSize | 880 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 896 | 5 | refitT | 0040-settings.js |
| setTextFactor | 903 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 977 | 4 | — | 0050-number-format.js |
| localeFormat | 984 | 11 | — | 0050-number-format.js |
| groupLike | 1002 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1017 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1057 | 14 | — | 0050-number-format.js |
| isDigit | 1071 | 1 | — | 0050-number-format.js |
| ungroupDots | 1077 | 5 | — | 0050-number-format.js |
| unApart | 1085 | 1 | — | 0050-number-format.js |
| toInternal | 1086 | 12 | — | 0050-number-format.js |
| basedPoint | 1099 | 1 | — | 0050-number-format.js |
| toDisplay | 1104 | 1 | — | 0050-number-format.js |
| answerDisplay | 1106 | 1 | — | 0050-number-format.js |
| withSigns | 1107 | 7 | — | 0050-number-format.js |
| displayed | 1114 | 8 | — | 0050-number-format.js |
| mathSource | 1139 | 13 | — | 0050-number-format.js |
| commaMath | 1153 | 17 | — | 0050-number-format.js |
| decSign | 1171 | 1 | — | 0050-number-format.js |
| digitSpaces | 1183 | 27 | — | 0050-number-format.js |
| groupedRun | 1213 | 11 | — | 0050-number-format.js |
| barsProblem | 1227 | 5 | — | 0050-number-format.js |
| formatProblem | 1233 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1283 | 8 | — | 0060-pro.js |
| proOffered | 1291 | 1 | — | 0060-pro.js |
| hasPro | 1292 | 1 | — | 0060-pro.js |
| proGate | 1363 | 6 | — | 0060-pro.js |
| maxPrecision | 1369 | 1 | — | 0060-pro.js |
| try3dLeft | 1379 | 4 | — | 0060-pro.js |
| can3d | 1383 | 1 | — | 0060-pro.js |
| may3d | 1385 | 1 | — | 0060-pro.js |
| open3dOk | 1387 | 6 | — | 0060-pro.js |
| startTry3d | 1393 | 6 | — | 0060-pro.js |
| endTry3d | 1400 | 7 | — | 0060-pro.js |
| showTry3d | 1407 | 1 | — | 0060-pro.js |
| trycadLeft | 1412 | 1 | — | 0060-pro.js |
| trycadMark | 1416 | 1 | — | 0060-pro.js |
| trycadWasOn | 1417 | 1 | — | 0060-pro.js |
| cadOk | 1418 | 12 | — | 0060-pro.js |
| endTrycad | 1430 | 6 | — | 0060-pro.js |
| left3d | 1438 | 6 | — | 0060-pro.js |
| reviewApi | 1468 | 4 | — | 0060-pro.js |
| reviewRec | 1472 | 1 | — | 0060-pro.js |
| installTime | 1480 | 6 | — | 0060-pro.js |
| reviewWhy | 1487 | 22 | — | 0060-pro.js |
| reviewMoment | 1510 | 6 | — | 0060-pro.js |
| askReview | 1516 | 6 | — | 0060-pro.js |
| reviewNote | 1522 | 1 | — | 0060-pro.js |
| noteUse | 1528 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1533 | 9 | — | 0060-pro.js |
| reviewDone | 1543 | 7 | — | 0060-pro.js |
| decimalsOnly | 1557 | 1 | — | 0060-pro.js |
| withFraction | 1559 | 1 | — | 0060-pro.js |
| optsFor | 1560 | 4 | — | 0060-pro.js |
| addNotes | 1567 | 4 | — | 0060-pro.js |
| exactBeside | 1574 | 4 | — | 0060-pro.js |
| plainerForms | 1578 | 19 | — | 0060-pro.js |
| engineOpts | 1597 | 7 | — | 0060-pro.js |
| timeLimit | 1629 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1647 | 14 | — | 0070-history.js |
| histLineCheck | 1689 | 16 | — | 0070-history.js |
| validAnsNo | 1705 | 1 | — | 0070-history.js |
| histNoOf | 1723 | 1 | — | 0070-history.js |
| numberLines | 1726 | 6 | histNo | 0070-history.js |
| ansSkip | 1741 | 1 | — | 0070-history.js |
| setAnsNos | 1750 | 4 | ansNos | 0070-history.js |
| ansOf | 1756 | 13 | — | 0070-history.js |
| ansFollowHistory | 1771 | 9 | — | 0070-history.js |
| ansOfNow | 1781 | 7 | — | 0070-history.js |
| keepAsAns | 1790 | 15 | — | 0070-history.js |
| ansAgain | 1805 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1828 | 6 | — | 0070-history.js |
| ansNowAt | 1835 | 6 | — | 0070-history.js |
| toAsk | 1856 | 1 | — | 0070-history.js |
| askUses | 1857 | 16 | — | 0070-history.js |
| saveHistoryNow | 1874 | 1 | — | 0070-history.js |
| trimHistory | 1877 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1937 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1943 | 1 | — | 0080-elements-1.js |
| histUser | 1944 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1945 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1971 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1986 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1997 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2019 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2025 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2044 | 1 | — | 0080-elements-1.js |
| pinchApply | 2047 | 9 | — | 0080-elements-1.js |
| freezeLong | 2060 | 9 | — | 0080-elements-1.js |
| thawLong | 2069 | 1 | — | 0080-elements-1.js |
| bindPinch | 2070 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2180 | 1 | — | 0080-elements-1.js |
| makeKey | 2219 | 46 | — | 0080-elements-1.js |
| bindPress | 2268 | 25 | — | 0080-elements-1.js |
| openVarPop | 2296 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2308 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2314 | 1 | — | 0080-elements-1.js |
| symPage | 2318 | 23 | — | 0080-elements-1.js |
| symFields | 2342 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2359 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2405 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2428 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2429 | 12 | — | 0080-elements-1.js |
| foldKeys | 2448 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2464 | 35 | — | 0080-elements-1.js |
| setPage | 2499 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2512 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2525 | 9 | — | 0080-elements-1.js |
| progOn | 2545 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2546 | 4 | — | 0080-elements-1.js |
| progType | 2551 | 7 | — | 0080-elements-1.js |
| progInt | 2559 | 5 | — | 0080-elements-1.js |
| progParts | 2564 | 11 | — | 0080-elements-1.js |
| progBand | 2576 | 10 | progEl | 0080-elements-1.js |
| progSave | 2586 | 1 | — | 0080-elements-1.js |
| rpnClean | 2602 | 10 | — | 0080-elements-1.js |
| rpnItem | 2613 | 8 | — | 0080-elements-1.js |
| rpnLine | 2622 | 1 | — | 0080-elements-1.js |
| rpnFill | 2624 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2631 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2638 | 1 | — | 0080-elements-1.js |
| rpnSave | 2640 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2641 | 1 | — | 0080-elements-1.js |
| rpnKey | 2645 | 7 | — | 0080-elements-1.js |
| rpnArg | 2655 | 14 | — | 0080-elements-1.js |
| rpnWork | 2672 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2682 | 1 | — | 0080-elements-1.js |
| rpnTake | 2683 | 16 | — | 0080-elements-1.js |
| rpnOp | 2699 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2724 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2735 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2746 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2752 | 7 | — | 0080-elements-1.js |
| rpnShown | 2763 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2776 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2805 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2808 | 6 | — | 0080-elements-1.js |
| progRefresh | 2815 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2820 | 37 | — | 0080-elements-1.js |
| offerUndo | 2866 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2871 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2889 | 6 | — | 0080-elements-1.js |
| nfOpts | 2899 | 1 | — | 0080-elements-1.js |
| tgt | 2903 | 1 | — | 0080-elements-1.js |
| boxed | 2903 | 1 | — | 0080-elements-1.js |
| targetChanged | 2906 | 1 | — | 0080-elements-1.js |
| boxSelected | 2908 | 1 | — | 0080-elements-1.js |
| stepOver | 2910 | 1 | — | 0080-elements-1.js |
| insert | 2911 | 34 | — | 0080-elements-1.js |
| naturalKey | 2950 | 17 | — | 0080-elements-1.js |
| naturalMove | 2969 | 11 | — | 0080-elements-1.js |
| mlOn | 2988 | 1 | — | 0080-elements-1.js |
| mlSetup | 2999 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3030 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3032 | 1 | — | 0080-elements-1.js |
| mlFromField | 3036 | 22 | — | 0080-elements-1.js |
| mlPlain | 3058 | 5 | — | 0080-elements-1.js |
| mlChanged | 3065 | 9 | — | 0080-elements-1.js |
| mlText | 3074 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3075 | 2 | — | 0080-elements-1.js |
| mlWords | 3078 | 5 | — | 0080-elements-1.js |
| mlInsert | 3084 | 14 | — | 0080-elements-1.js |
| mlAction | 3099 | 8 | — | 0080-elements-1.js |
| action | 3107 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3197 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3316 | 14 | — | 0080-elements-1.js |
| autosize | 3330 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3352 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3359 | 15 | — | 0080-elements-1.js |
| revealX | 3374 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3397 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3432 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3433 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3469 | 1 | — | 0086-key-modes.js |
| kmParen | 3471 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3477 | 5 | — | 0086-key-modes.js |
| kmBuild | 3482 | 12 | — | 0086-key-modes.js |
| firstModes | 3495 | 5 | — | 0086-key-modes.js |
| kmTitle | 3500 | 1 | — | 0086-key-modes.js |
| kmChoose | 3501 | 5 | — | 0086-key-modes.js |
| kmSet | 3506 | 4 | — | 0086-key-modes.js |
| kmSync | 3511 | 23 | — | 0086-key-modes.js |
| kmLeave | 3535 | 1 | — | 0086-key-modes.js |
| focusExpr | 3536 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3550 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3569 | 9 | — | 0090-elements-2.js |
| givenExpr | 3585 | 33 | — | 0090-elements-2.js |
| normalizeField | 3618 | 7 | — | 0090-elements-2.js |
| draftNow | 3630 | 1 | — | 0090-elements-2.js |
| noteField | 3635 | 9 | — | 0090-elements-2.js |
| stepField | 3644 | 13 | — | 0090-elements-2.js |
| syncTyping | 3659 | 1 | — | 0090-elements-2.js |
| exprChanged | 3660 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3683 | 1 | — | 0090-elements-2.js |
| asRead | 3684 | 1 | — | 0090-elements-2.js |
| treeProblem | 3686 | 23 | — | 0090-elements-2.js |
| isOpen | 3710 | 1 | — | 0090-elements-2.js |
| updateMathView | 3714 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3747 | 9 | — | 0090-elements-2.js |
| mathMarks | 3759 | 9 | — | 0090-elements-2.js |
| naturalSource | 3774 | 8 | — | 0090-elements-2.js |
| revealAt | 3782 | 10 | — | 0090-elements-2.js |
| revealIn | 3793 | 5 | — | 0090-elements-2.js |
| inputNotes | 3844 | 72 | — | 0090-elements-2.js |
| withNotes | 3918 | 10 | — | 0090-elements-2.js |
| previewFor | 3930 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3955 | 9 | — | 0090-elements-2.js |
| previewRefs | 3967 | 9 | — | 0090-elements-2.js |
| stopPreview | 3978 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3979 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4018 | 17 | — | 0090-elements-2.js |
| resultOf | 4037 | 1 | — | 0090-elements-2.js |
| shownText | 4038 | 6 | — | 0090-elements-2.js |
| displayResult | 4044 | 7 | — | 0090-elements-2.js |
| typedAgain | 4055 | 5 | — | 0090-elements-2.js |
| copyResultText | 4060 | 5 | — | 0090-elements-2.js |
| latexOf | 4068 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4102 | 20 | — | 0090-elements-2.js |
| ungroupText | 4124 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4130 | 4 | — | 0090-elements-2.js |
| resultText | 4134 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4145 | 40 | — | 0090-elements-2.js |
| supText | 4198 | 1 | — | 0090-elements-2.js |
| topApprox | 4200 | 13 | — | 0090-elements-2.js |
| answerWords | 4216 | 6 | — | 0090-elements-2.js |
| resultLines | 4223 | 7 | — | 0090-elements-2.js |
| hasUnits | 4231 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4239 | 7 | — | 0090-elements-2.js |
| numberNodes | 4249 | 41 | — | 0090-elements-2.js |
| plainInto | 4291 | 14 | — | 0090-elements-2.js |
| groupText | 4311 | 14 | — | 0090-elements-2.js |
| mathWords | 4329 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4393 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4424 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4461 | 7 | — | 0090-elements-2.js |
| showResult | 4468 | 20 | — | 0090-elements-2.js |
| showReply | 4488 | 1 | — | 0090-elements-2.js |
| fitLines | 4491 | 34 | — | 0090-elements-2.js |
| isMathWord | 4528 | 1 | — | 0090-elements-2.js |
| mathResult | 4531 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4742 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4743 | 6 | — | 0090-elements-2.js |
| argName | 4829 | 8 | — | 0090-elements-2.js |
| argNames | 4837 | 1 | — | 0090-elements-2.js |
| kindText | 4838 | 7 | — | 0090-elements-2.js |
| localMessage | 4847 | 16 | — | 0090-elements-2.js |
| sayable | 4871 | 1 | — | 0090-elements-2.js |
| POLE | 4872 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4873 | 1 | — | 0090-elements-2.js |
| typedCall | 4875 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4879 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4890 | 1 | — | 0100-giac-1.js |
| casKind | 4894 | 4 | — | 0100-giac-1.js |
| lateReply | 4898 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4900 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4913 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4914 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4924 | 7 | — | 0100-giac-1.js |
| casHint | 4932 | 13 | — | 0100-giac-1.js |
| casLoad | 4948 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4952 | 9 | — | 0100-giac-1.js |
| casFailText | 4963 | 1 | — | 0100-giac-1.js |
| casPlain | 4970 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4971 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4976 | 6 | — | 0100-giac-1.js |
| casChecks | 4985 | 1 | — | 0100-giac-1.js |
| casSame | 4986 | 1 | — | 0100-giac-1.js |
| casClose | 4986 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4987 | 1 | — | 0100-giac-1.js |
| casCheck | 4987 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4994 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5024 | 21 | — | 0100-giac-1.js |
| casAngled | 5050 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5056 | 16 | — | 0100-giac-1.js |
| casSigned | 5075 | 9 | — | 0100-giac-1.js |
| casTry | 5085 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5233 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5256 | 65 | — | 0100-giac-1.js |
| whyNone | 5322 | 6 | — | 0100-giac-1.js |
| topArgs | 5329 | 10 | — | 0100-giac-1.js |
| orderNote | 5341 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5344 | 1 | — | 0100-giac-1.js |
| engineForm | 5345 | 1 | — | 0100-giac-1.js |
| exactAgain | 5356 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5367 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5405 | 15 | — | 0100-giac-1.js |
| quantityName | 5420 | 1 | — | 0100-giac-1.js |
| dimText | 5422 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5434 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5444 | 11 | — | 0100-giac-1.js |
| targetOf | 5456 | 19 | — | 0100-giac-1.js |
| dimSum | 5476 | 1 | — | 0100-giac-1.js |
| powersOf | 5477 | 1 | — | 0100-giac-1.js |
| sourceOf | 5479 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5498 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5499 | 1 | — | 0100-giac-1.js |
| otherKind | 5500 | 1 | — | 0100-giac-1.js |
| nearKind | 5503 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5561 | 25 | — | 0100-giac-1.js |
| showPreview | 5594 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5606 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5607 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5608 | 39 | — | 0100-giac-1.js |
| inchHint | 5650 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5664 | 1 | — | 0100-giac-1.js |
| symbolNote | 5667 | 21 | — | 0100-giac-1.js |
| inNote | 5689 | 4 | — | 0100-giac-1.js |
| inchNote | 5693 | 10 | — | 0100-giac-1.js |
| cutMessage | 5704 | 6 | — | 0100-giac-1.js |
| STARTING | 5711 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5726 | 1 | — | 0100-giac-1.js |
| fieldStep | 5727 | 1 | — | 0100-giac-1.js |
| later | 5728 | 1 | — | 0100-giac-1.js |
| waits | 5729 | 1 | — | 0100-giac-1.js |
| commit | 5750 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5769 | 5 | — | 0100-giac-1.js |
| unanswered | 5776 | 7 | — | 0100-giac-1.js |
| exactCame | 5786 | 3 | — | 0100-giac-1.js |
| commitWork | 5789 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6074 | 1 | — | 0100-giac-1.js |
| keptStale | 6075 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6079 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6083 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6093 | 12 | — | 0100-giac-1.js |
| keepLine | 6105 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6146 | 20 | — | 0100-giac-1.js |
| releaseKept | 6168 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6200 | 1 | — | 0100-giac-1.js |
| keptCut | 6207 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6258 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6283 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6316 | 16 | — | 0100-giac-1.js |
| definitionKept | 6334 | 23 | — | 0100-giac-1.js |
| definitionMade | 6357 | 11 | — | 0100-giac-1.js |
| setInput | 6368 | 12 | — | 0100-giac-1.js |
| hasAns | 6386 | 1 | — | 0110-giac-2.js |
| ansResolved | 6387 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6408 | 7 | — | 0110-giac-2.js |
| announce | 6440 | 7 | — | 0110-giac-2.js |
| formBoxes | 6473 | 1 | — | 0110-giac-2.js |
| cfRow | 6475 | 1 | — | 0110-giac-2.js |
| cfCol | 6476 | 1 | — | 0110-giac-2.js |
| cfOp | 6477 | 1 | — | 0110-giac-2.js |
| cfBig | 6478 | 1 | — | 0110-giac-2.js |
| cfT | 6479 | 1 | — | 0110-giac-2.js |
| cfLbl | 6480 | 1 | — | 0110-giac-2.js |
| textWidth | 6580 | 1 | — | 0110-giac-2.js |
| cfTeX | 6582 | 1 | — | 0110-giac-2.js |
| renderTeX | 6583 | 4 | — | 0110-giac-2.js |
| scanBox | 6591 | 11 | — | 0110-giac-2.js |
| boxText | 6603 | 5 | — | 0110-giac-2.js |
| asUnknown | 6611 | 5 | — | 0110-giac-2.js |
| formUnknown | 6619 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6621 | 9 | — | 0110-giac-2.js |
| formVar | 6631 | 5 | — | 0110-giac-2.js |
| formValue | 6636 | 10 | — | 0110-giac-2.js |
| eqNames | 6647 | 4 | — | 0110-giac-2.js |
| countEq | 6651 | 1 | — | 0110-giac-2.js |
| formProblems | 6653 | 36 | — | 0110-giac-2.js |
| formMissing | 6690 | 9 | — | 0110-giac-2.js |
| openForm | 6700 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6823 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6885 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6909 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6959 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6963 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6998 | 7 | — | 0110-giac-2.js |
| showCellPos | 7005 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7010 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7039 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7049 | 1 | — | 0110-giac-2.js |
| buildEquations | 7050 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7084 | 2 | — | 0110-giac-2.js |
| removeEquation | 7086 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7097 | 6 | — | 0110-giac-2.js |
| eqSide | 7104 | 5 | — | 0110-giac-2.js |
| solveExpr | 7109 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7123 | 4 | — | 0110-giac-2.js |
| closeForm | 7127 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7139 | 4 | — | 0110-giac-2.js |
| focusBox | 7146 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7155 | 11 | — | 0110-giac-2.js |
| formEnter | 7169 | 17 | — | 0110-giac-2.js |
| formChanged | 7186 | 68 | — | 0110-giac-2.js |
| revealResult | 7258 | 14 | — | 0110-giac-2.js |
| formInsert | 7273 | 17 | — | 0110-giac-2.js |
| formCalculate | 7290 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7323 | 8 | — | 0110-giac-2.js |
| formRestore | 7331 | 8 | — | 0110-giac-2.js |
| formRemember | 7340 | 19 | — | 0110-giac-2.js |
| keepDraft | 7362 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7367 | 5 | — | 0110-giac-2.js |
| formStep | 7373 | 14 | — | 0110-giac-2.js |
| formClear | 7387 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7398 | 23 | — | 0110-giac-2.js |
| matrixCells | 7422 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7432 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7445 | 8 | — | 0110-giac-2.js |
| tableIn | 7462 | 18 | — | 0110-giac-2.js |
| splitRow | 7480 | 1 | — | 0110-giac-2.js |
| pasteValue | 7496 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7504 | 10 | — | 0110-giac-2.js |
| pastedValues | 7515 | 7 | — | 0110-giac-2.js |
| pastedCells | 7523 | 8 | — | 0110-giac-2.js |
| pasteText | 7533 | 6 | — | 0110-giac-2.js |
| clipApi | 7542 | 1 | — | 0110-giac-2.js |
| clipShow | 7545 | 4 | — | 0110-giac-2.js |
| clipLook | 7549 | 8 | — | 0110-giac-2.js |
| clipPaste | 7557 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7570 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7639 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7648 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7677 | 27 | — | 0110-giac-2.js |
| parseBlock | 7705 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7719 | 21 | — | 0110-giac-2.js |
| formPaste | 7740 | 28 | — | 0110-giac-2.js |
| splitTop | 7770 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7781 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7824 | 9 | — | 0110-giac-2.js |
| hasX | 7839 | 1 | — | 0110-giac-2.js |
| r6 | 7840 | 1 | — | 0110-giac-2.js |
| eqVars | 7841 | 4 | — | 0110-giac-2.js |
| formGraphable | 7845 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7865 | 12 | — | 0110-giac-2.js |
| around | 7877 | 1 | — | 0110-giac-2.js |
| pairText | 7879 | 1 | — | 0110-giac-2.js |
| formGraph | 7880 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7964 | 11 | — | 0120-giac-3.js |
| plotSystem | 7976 | 15 | — | 0120-giac-3.js |
| matrixRows | 8002 | 15 | — | 0120-giac-3.js |
| graphRoute | 8017 | 39 | — | 0120-giac-3.js |
| graphOf | 8056 | 23 | — | 0120-giac-3.js |
| graphLabel | 8080 | 2 | — | 0120-giac-3.js |
| plottable | 8087 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8096 | 1 | — | 0120-giac-3.js |
| beforeClose | 8098 | 4 | — | 0120-giac-3.js |
| selectBox | 8104 | 17 | — | 0120-giac-3.js |
| firstPart | 8123 | 1 | — | 0120-giac-3.js |
| referenceParts | 8137 | 1 | — | 0120-giac-3.js |
| referenceText | 8138 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8139 | 1 | — | 0120-giac-3.js |
| lineRefs | 8141 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8142 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8169 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8191 | 1 | — | 0120-giac-3.js |
| asValue | 8194 | 1 | — | 0120-giac-3.js |
| refsPut | 8196 | 23 | — | 0120-giac-3.js |
| putAns | 8225 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8236 | 1 | — | 0120-giac-3.js |
| isOwnName | 8247 | 1 | — | 0120-giac-3.js |
| ansApart | 8248 | 1 | — | 0120-giac-3.js |
| ansFixed | 8249 | 12 | — | 0120-giac-3.js |
| ansNot | 8261 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8275 | 1 | — | 0120-giac-3.js |
| hasConstant | 8308 | 4 | — | 0120-giac-3.js |
| rowValue | 8313 | 9 | — | 0120-giac-3.js |
| wrapValue | 8327 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8330 | 7 | — | 0120-giac-3.js |
| roundHowText | 8338 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8344 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8350 | 1 | — | 0120-giac-3.js |
| sureZeros | 8355 | 5 | — | 0120-giac-3.js |
| farFrom | 8361 | 8 | — | 0120-giac-3.js |
| halfUlp | 8370 | 1 | — | 0120-giac-3.js |
| keptValue | 8378 | 11 | — | 0120-giac-3.js |
| applyUnc | 8391 | 1 | — | 0120-giac-3.js |
| settlePM | 8396 | 1 | — | 0120-giac-3.js |
| settleUnc | 8401 | 24 | — | 0120-giac-3.js |
| pmRight | 8442 | 1 | — | 0120-giac-3.js |
| lossKind | 8443 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8458 | 1 | — | 0120-giac-3.js |
| lossFound | 8462 | 18 | — | 0120-giac-3.js |
| settleLoss | 8482 | 35 | — | 0120-giac-3.js |
| lossPreview | 8519 | 6 | — | 0120-giac-3.js |
| decParts | 8527 | 1 | — | 0120-giac-3.js |
| sigDigits | 8529 | 1 | — | 0120-giac-3.js |
| roundSig | 8531 | 1 | — | 0120-giac-3.js |
| decAgree | 8533 | 1 | — | 0120-giac-3.js |
| curPrecision | 8535 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8539 | 1 | — | 0120-giac-3.js |
| ansBack | 8555 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8573 | 1 | — | 0120-giac-3.js |
| bigGet | 8579 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8582 | 1 | — | 0120-giac-3.js |
| bigTried | 8583 | 1 | — | 0120-giac-3.js |
| hpGet | 8584 | 1 | — | 0120-giac-3.js |
| selUnc | 8588 | 5 | — | 0120-giac-3.js |
| lineUsable | 8594 | 1 | — | 0120-giac-3.js |
| refApprox | 8596 | 7 | — | 0120-giac-3.js |
| refineRefs | 8607 | 36 | — | 0120-giac-3.js |
| askExact | 8653 | 8 | — | 0120-giac-3.js |
| askValue | 8661 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8677 | 23 | — | 0120-giac-3.js |
| knowSure | 8702 | 26 | — | 0120-giac-3.js |
| sureRefs | 8729 | 6 | — | 0120-giac-3.js |
| lineAgain | 8740 | 1 | — | 0120-giac-3.js |
| ungrouped | 8741 | 1 | — | 0120-giac-3.js |
| bigExact | 8742 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8783 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8795 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8801 | 4 | — | 0120-giac-3.js |
| insertResult | 8806 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8845 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8854 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8856 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8862 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8863 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8871 | 1 | — | 0120-giac-3.js |
| renderHistory | 8879 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8918 | 6 | — | 0120-giac-3.js |
| drawOlder | 8924 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8942 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8946 | 12 | — | 0120-giac-3.js |
| historyItem | 8959 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9022 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9048 | 16 | — | 0120-giac-3.js |
| oneItems | 9071 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9072 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9073 | 11 | — | 0120-giac-3.js |
| oneLines | 9084 | 14 | — | 0120-giac-3.js |
| edgeFade | 9100 | 6 | — | 0120-giac-3.js |
| fadeSel | 9110 | 1 | — | 0120-giac-3.js |
| fadesIn | 9111 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9124 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9136 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9167 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9219 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9220 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9228 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9263 | 1 | — | 0120-giac-3.js |
| historyMenu | 9264 | 93 | — | 0120-giac-3.js |
| functionOfX | 9360 | 8 | — | 0120-giac-3.js |
| outerParens | 9369 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9388 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9447 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9457 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9467 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9480 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9485 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9497 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9499 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9512 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9515 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9535 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9541 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9542 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9549 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9579 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9580 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9584 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9602 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9720 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9768 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9959 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10021 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10056 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10077 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11191 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11205 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11208 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11214 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11215 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11232 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11236 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11237 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11249 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11259 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11321 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11361 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11494 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11536 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11543 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11544 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11556 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11557 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11558 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11559 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11565 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11591 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11605 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11612 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11628 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11697 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11739 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11748 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11757 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11766 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11776 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11792 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11800 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11806 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11822 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11827 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11839 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11840 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11842 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11845 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11851 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11864 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11865 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11867 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11874 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11895 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11906 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11911 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11932 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11942 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11952 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11959 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11967 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11968 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12017 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12021 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12031 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12080 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12098 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12099 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12100 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12101 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12104 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12109 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12116 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12119 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12132 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12134 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12145 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12153 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12181 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12183 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12197 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12213 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12247 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12261 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12268 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12269 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12281 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12286 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12448 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12458 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12476 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12485 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12506 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12512 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12533 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12539 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12549 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12564 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12597 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12602 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12641 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12671 | 4 | — | 0150-a-line-of-the.js |
| layers | 12675 | 17 | — | 0150-a-line-of-the.js |
| panel | 12694 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12739 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12814 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12845 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12862 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12913 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12943 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12970 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12975 | 14 | — | 0160-examples.js |
| runStarter | 12989 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12999 | 1 | — | 0160-examples.js |
| useExample | 13141 | 4 | — | 0160-examples.js |
| openExamples | 13145 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13181 | 8 | — | 0170-catalogs.js |
| readCatalog | 13196 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13262 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13270 | 7 | — | 0170-catalogs.js |
| catName | 13318 | 1 | — | 0170-catalogs.js |
| openCatalog | 13488 | 67 | — | 0170-catalogs.js |
| localName | 13560 | 8 | — | 0170-catalogs.js |
| catalogRow | 13568 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13608 | 6 | — | 0170-catalogs.js |
| argSep | 13616 | 1 | — | 0170-catalogs.js |
| syntaxText | 13617 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13628 | 4 | — | 0170-catalogs.js |
| useItem | 13632 | 5 | — | 0170-catalogs.js |
| unitText | 13675 | 5 | — | 0170-catalogs.js |
| loadSugData | 13680 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13687 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13715 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13731 | 15 | — | 0170-catalogs.js |
| unitsIn | 13748 | 14 | — | 0170-catalogs.js |
| unitNote | 13762 | 1 | — | 0170-catalogs.js |
| conversionChips | 13800 | 13 | — | 0170-catalogs.js |
| nameChips | 13815 | 40 | — | 0170-catalogs.js |
| unitCategory | 13856 | 4 | — | 0170-catalogs.js |
| showSuggest | 13860 | 11 | — | 0170-catalogs.js |
| applySuggest | 13872 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13899 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13941 | 62 | — | 0170-catalogs.js |
| argContext | 14009 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14027 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14064 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14096 | 1 | — | 0180-plot.js |
| topParts | 14098 | 12 | — | 0180-plot.js |
| topEquals | 14111 | 9 | — | 0180-plot.js |
| polarText | 14121 | 1 | — | 0180-plot.js |
| lineItems | 14123 | 28 | — | 0180-plot.js |
| equal2dKey | 14155 | 1 | — | 0180-plot.js |
| equal2dFor | 14156 | 9 | — | 0180-plot.js |
| plotItems | 14165 | 7 | — | 0180-plot.js |
| itemDefines | 14175 | 1 | — | 0180-plot.js |
| boxKind | 14190 | 1 | — | 0180-plot.js |
| tRange | 14192 | 1 | — | 0180-plot.js |
| sampleCurve | 14194 | 28 | — | 0180-plot.js |
| marchCells | 14224 | 48 | — | 0180-plot.js |
| gridAxis | 14272 | 1 | — | 0180-plot.js |
| computeImplicit | 14274 | 50 | — | 0180-plot.js |
| implicitWindow | 14325 | 8 | — | 0180-plot.js |
| shownExpr | 14336 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14348 | 1 | — | 0190-sliders.js |
| fkLetters | 14351 | 4 | — | 0190-sliders.js |
| sliderLetters | 14355 | 10 | — | 0190-sliders.js |
| withSliders | 14366 | 4 | — | 0190-sliders.js |
| sliderOf | 14373 | 9 | — | 0190-sliders.js |
| sliderSet | 14382 | 5 | — | 0190-sliders.js |
| sliderValues | 14387 | 5 | — | 0190-sliders.js |
| sliderShown | 14392 | 1 | — | 0190-sliders.js |
| sliderBox | 14395 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14523 | 22 | — | 0190-sliders.js |
| sliderGif | 14547 | 39 | — | 0190-sliders.js |
| frameWithBand | 14587 | 12 | — | 0190-sliders.js |
| closedCurve | 14601 | 6 | — | 0190-sliders.js |
| selfCrossings | 14613 | 35 | — | 0190-sliders.js |
| crossesItself | 14648 | 40 | — | 0190-sliders.js |
| polarCover | 14697 | 42 | — | 0190-sliders.js |
| overlapShare | 14739 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14779 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14810 | 1 | — | 0190-sliders.js |
| curveValue | 14811 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14832 | 23 | — | 0190-sliders.js |
| computeCurves | 14855 | 12 | — | 0190-sliders.js |
| curvesBox | 14868 | 8 | — | 0190-sliders.js |
| drawCurves | 14876 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14896 | 10 | — | 0190-sliders.js |
| openPlot | 14906 | 213 | — | 0190-sliders.js |
| openPlotWith | 15127 | 30 | — | 0190-sliders.js |
| askEngine | 15162 | 4 | — | 0190-sliders.js |
| askNumber | 15171 | 4 | — | 0190-sliders.js |
| askText | 15177 | 1 | — | 0190-sliders.js |
| withoutC | 15181 | 8 | — | 0190-sliders.js |
| applyPending | 15190 | 45 | — | 0190-sliders.js |
| compute | 15235 | 98 | — | 0190-sliders.js |
| autoView | 15333 | 50 | — | 0190-sliders.js |
| ctlRoom | 15384 | 4 | — | 0190-sliders.js |
| withoutRoom | 15389 | 5 | — | 0190-sliders.js |
| gifRoom | 15395 | 5 | — | 0190-sliders.js |
| niceStep | 15400 | 6 | — | 0190-sliders.js |
| fmt | 15407 | 7 | — | 0190-sliders.js |
| gridValues | 15416 | 8 | — | 0190-sliders.js |
| viewOk | 15425 | 4 | — | 0190-sliders.js |
| draw | 15429 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15540 | 27 | — | 0190-sliders.js |
| shortValue | 15569 | 10 | — | 0190-sliders.js |
| zoom | 15579 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15610 | 134 | — | 0190-sliders.js |
| showPoint | 15744 | 22 | — | 0190-sliders.js |
| setItems | 15767 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15799 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15847 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15848 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15853 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15869 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15873 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15874 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15889 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15918 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15932 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15957 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16019 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16024 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16025 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16027 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16031 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16043 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16057 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16063 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16072 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16098 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16116 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16140 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16152 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16164 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16174 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16194 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16217 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16225 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16227 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16241 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16269 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16275 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16297 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16299 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16319 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16342 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16348 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16355 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16377 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16408 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16414 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16424 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16456 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16476 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16478 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16488 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16506 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16514 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16521 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16538 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16550 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16563 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16565 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16570 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16576 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16577 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16579 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16580 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16587 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16597 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16605 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16657 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16678 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16683 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16691 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16706 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16738 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16807 | 65 | — | 0230-area.js |
| syncAreaBox | 16873 | 8 | — | 0230-area.js |
| setAreaOpen | 16883 | 11 | — | 0230-area.js |
| revToggled | 16896 | 11 | — | 0230-area.js |
| revFailed | 16915 | 6 | — | 0230-area.js |
| revLit | 16921 | 1 | — | 0230-area.js |
| revTo3d | 16922 | 25 | — | 0230-area.js |
| revHint | 16949 | 13 | — | 0230-area.js |
| revReady | 16964 | 7 | — | 0230-area.js |
| buildShapes | 16975 | 27 | — | 0230-area.js |
| buildShapes2d | 17002 | 1 | — | 0230-area.js |
| drawShape2d | 17005 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17017 | 23 | — | 0230-area.js |
| areaG | 17040 | 1 | — | 0230-area.js |
| areaTyped | 17044 | 1 | — | 0230-area.js |
| areaPairChanged | 17045 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17117 | 16 | — | 0230-area.js |
| findCrossings | 17137 | 44 | — | 0230-area.js |
| crossingsOver | 17184 | 12 | — | 0230-area.js |
| short | 17197 | 1 | — | 0230-area.js |
| splitRoots | 17199 | 8 | — | 0230-area.js |
| computeArea | 17210 | 12 | — | 0230-area.js |
| areaNotDrawn | 17223 | 10 | — | 0230-area.js |
| areaKey | 17234 | 4 | — | 0230-area.js |
| showAreaMode | 17238 | 7 | — | 0230-area.js |
| setAreaMode | 17245 | 11 | — | 0230-area.js |
| revealArea | 17257 | 9 | — | 0230-area.js |
| computeAreaOnly | 17267 | 95 | — | 0230-area.js |
| seriesY | 17364 | 11 | — | 0230-area.js |
| drawArea | 17375 | 88 | — | 0230-area.js |
| fmtK | 17464 | 5 | — | 0230-area.js |
| revState | 17470 | 4 | — | 0230-area.js |
| revUndoable | 17474 | 12 | — | 0230-area.js |
| revRestore | 17486 | 7 | — | 0230-area.js |
| revOpen | 17494 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17513 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17514 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17516 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17521 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17533 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17536 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17549 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17564 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17613 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17620 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17627 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17638 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17661 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17682 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17696 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17706 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17710 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17765 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17767 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17913 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17940 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18031 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18177 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18209 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18222 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18238 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18239 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18241 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18253 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18266 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18273 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18277 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18288 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18494 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18511 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18677 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18695 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18698 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18722 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18742 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18749 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18774 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18787 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18853 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18966 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19001 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19014 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19044 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19066 | 1 | — | 0260-volume.js |
| shapeTo3d | 19068 | 7 | — | 0260-volume.js |
| buildVolume3d | 19075 | 146 | — | 0260-volume.js |
| volumeAuto | 19223 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19235 | 7 | — | 0260-volume.js |
| drawSphere | 19244 | 26 | — | 0260-volume.js |
| clearVolume | 19271 | 8 | — | 0260-volume.js |
| setVolumeShade | 19281 | 15 | — | 0260-volume.js |
| solidNow | 19304 | 7 | — | 0260-volume.js |
| showSolidValues | 19311 | 17 | — | 0260-volume.js |
| solidRefresh | 19329 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19334 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19341 | 30 | — | 0260-volume.js |
| volumeSetup | 19372 | 10 | — | 0260-volume.js |
| realRegion | 19392 | 10 | — | 0260-volume.js |
| findRealRegion | 19402 | 58 | — | 0260-volume.js |
| signChanges | 19461 | 9 | — | 0260-volume.js |
| polar | 19470 | 1 | — | 0260-volume.js |
| regionExpr | 19473 | 6 | — | 0260-volume.js |
| regionNumeric | 19481 | 10 | — | 0260-volume.js |
| regionDigits | 19492 | 1 | — | 0260-volume.js |
| regionExact | 19498 | 1 | — | 0260-volume.js |
| regionIntegral | 19501 | 8 | — | 0260-volume.js |
| aboutValue | 19510 | 1 | — | 0260-volume.js |
| computeVolume | 19513 | 32 | — | 0260-volume.js |
| encOffer | 19548 | 9 | — | 0260-volume.js |
| computeSurface | 19559 | 71 | — | 0260-volume.js |
| encD | 19653 | 1 | — | 0260-volume.js |
| encGrid | 19655 | 5 | — | 0260-volume.js |
| encParts | 19661 | 22 | — | 0260-volume.js |
| encEdge | 19685 | 14 | — | 0260-volume.js |
| nearSimples | 19700 | 12 | — | 0260-volume.js |
| nearSimple | 19712 | 1 | — | 0260-volume.js |
| shiftSq | 19714 | 1 | — | 0260-volume.js |
| encValues | 19716 | 1 | — | 0260-volume.js |
| encRound | 19718 | 39 | — | 0260-volume.js |
| encRect | 19759 | 33 | — | 0260-volume.js |
| encSum | 19794 | 28 | — | 0260-volume.js |
| encNumeric | 19824 | 6 | — | 0260-volume.js |
| encText | 19831 | 12 | — | 0260-volume.js |
| encExpr | 19845 | 13 | — | 0260-volume.js |
| encIntegral | 19860 | 20 | — | 0260-volume.js |
| encRegion | 19883 | 34 | — | 0260-volume.js |
| computeEnclosed | 19918 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20008 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20009 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20022 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20034 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20055 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20057 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20157 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20230 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20247 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20247 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20249 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20257 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20272 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20280 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20286 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20321 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20331 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20343 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20427 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20433 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20442 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20521 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20523 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20532 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20557 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20588 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20654 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20674 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20687 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20698 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20699 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20705 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20763 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20764 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20764 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20765 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20766 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20767 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20768 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20805 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20819 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20820 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20826 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20850 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20859 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20894 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20901 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20904 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20911 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20929 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20936 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20964 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20970 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20971 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21161 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21174 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21224 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21232 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21248 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21282 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21300 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21301 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21308 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21314 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21326 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21331 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21346 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21365 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21386 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21436 | 10 | — | 0290-3d-plot-1.js |
| labText | 21447 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21450 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21451 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21462 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21477 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21482 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21501 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21516 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21545 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21547 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21549 | 1 | — | 0290-3d-plot-1.js |
| digits | 21551 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21561 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21565 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21572 | 29 | — | 0290-3d-plot-1.js |
| digText | 21602 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21611 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21613 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21615 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21619 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21631 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21711 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21720 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21736 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21743 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21916 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21943 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21972 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21993 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22005 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22018 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22031 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22089 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22092 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22121 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22199 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22230 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22271 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22316 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22323 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22329 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22338 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22343 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22349 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22350 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22351 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22355 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22356 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22357 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22365 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22417 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22441 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22498 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22528 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22561 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22585 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22592 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22651 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22658 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22869 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22888 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22931 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22934 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22935 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22937 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22941 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22947 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23062 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23111 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23131 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23266 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23279 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23336 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23457 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23622 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23665 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23866 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23887 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23889 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23900 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23919 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23950 | 1 | — | 0310-3d-plot-3.js |
| pp | 23952 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23955 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23962 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23972 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23979 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24017 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24057 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24065 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24072 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24102 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24104 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24111 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24128 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24142 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24217 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24332 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24402 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24431 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24484 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24509 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24568 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24580 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24832 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24836 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25623 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25636 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25657 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25688 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25908 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25909 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25911 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25920 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25921 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25923 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25926 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25927 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25933 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25944 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25945 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25958 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25991 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26005 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26025 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26048 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26072 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26092 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26109 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26114 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26120 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26134 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26135 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26152 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26178 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26192 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26216 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26229 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26256 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26800 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26806 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26810 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26811 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26812 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26818 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26837 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26895 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26899 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26905 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26913 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26926 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27131 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27188 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27191 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27194 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27195 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27196 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27222 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27229 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27241 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27250 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27270 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27293 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27299 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27303 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27322 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27360 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27404 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27438 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27440 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27441 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27447 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27449 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27461 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27474 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27486 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27497 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27516 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27529 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27551 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27558 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27570 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27575 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27620 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27648 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27663 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27711 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27959 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27984 | 14 | — | 0380-user-definitions.js |
| noteNames | 27999 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28018 | 8 | — | 0380-user-definitions.js |
| noArgument | 28027 | 1 | — | 0380-user-definitions.js |
| savedForm | 28029 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28034 | 30 | — | 0380-user-definitions.js |
| renameDef | 28068 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28079 | 5 | — | 0380-user-definitions.js |
| defsNow | 28117 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28123 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28139 | 1 | — | 0380-user-definitions.js |
| openDefs | 28140 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28295 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28303 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28322 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28350 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28360 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28361 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28370 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28381 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28391 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28435 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28456 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28468 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28481 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28494 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28495 | 28 | — | 0400-history-search-selection.js |
| selKey | 28528 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28529 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28553 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28578 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28586 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28615 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28622 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28636 | 15 | — | 0400-history-search-selection.js |
| selMore | 28651 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28724 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28729 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28741 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28742 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28758 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28767 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28797 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28811 | 7 | — | 0410-memory-keys.js |
| showMemory | 28818 | 11 | — | 0410-memory-keys.js |
| memOp | 28835 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28855 | 1 | — | 0410-memory-keys.js |
| memRecall | 28864 | 3 | — | 0410-memory-keys.js |
| memAdd | 28869 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28939 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28953 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28970 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28975 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28992 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29002 | 5 | — | 0420-what-is-new.js |
| CARDS | 29009 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29017 | 5 | — | 0420-what-is-new.js |
| closeNews | 29024 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29025 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29069 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29092 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29093 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29096 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29107 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29109 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29137 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29143 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29151 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29156 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29165 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29215 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29217 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29233 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29243 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29253 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29261 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29263 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29284 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29306 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29324 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29333 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29350 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29353 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29359 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29368 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29378 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29389 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29414 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29418 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29425 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29446 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29447 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29461 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29467 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29473 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29488 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29592 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29599 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29627 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29633 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29642 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29649 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29656 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29662 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29667 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29672 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29673 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29674 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29683 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29688 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29699 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29706 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29730 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29733 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29750 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29781 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29791 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29796 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29799 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29802 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29806 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29817 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29836 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30058 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30075 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30077 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30085 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30089 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30096 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30105 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30112 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30119 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30142 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30143 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30147 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30159 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30173 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30235 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30268 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30355 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30368 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30405 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30407 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30409 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30412 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30419 | 1 | — | 0440-everyday-calculations.js |
| grown | 30422 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30424 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30503 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30505 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30544 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30551 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30553 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30554 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30556 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30556 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30558 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30560 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30563 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30567 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30567 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30569 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30570 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30571 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30573 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30575 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30588 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30592 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30593 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30597 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30656 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30666 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30676 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30774 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30848 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30897 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30974 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31018 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31028 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31088 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31097 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31117 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31118 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31119 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31121 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31124 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31125 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31171 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31186 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31190 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31196 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31202 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31249 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31265 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31267 | 5 | — | 0460-statistics-1.js |
| statNum | 31273 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31288 | 5 | — | 0460-statistics-1.js |
| statVal | 31297 | 4 | — | 0460-statistics-1.js |
| statPlain | 31309 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31320 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31332 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31344 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31357 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31364 | 4 | — | 0460-statistics-1.js |
| statMedian | 31374 | 1 | — | 0460-statistics-1.js |
| statSum | 31378 | 5 | — | 0460-statistics-1.js |
| statOne | 31384 | 17 | — | 0460-statistics-1.js |
| allSame | 31404 | 1 | — | 0460-statistics-1.js |
| statLine | 31407 | 17 | — | 0460-statistics-1.js |
| statR2 | 31426 | 10 | — | 0460-statistics-1.js |
| statModels | 31437 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31554 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31568 | 1 | — | 0460-statistics-1.js |
| notePut | 31569 | 1 | — | 0460-statistics-1.js |
| noteSum | 31570 | 1 | — | 0460-statistics-1.js |
| cellPut | 31573 | 1 | — | 0460-statistics-1.js |
| cellSum | 31574 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31575 | 21 | — | 0460-statistics-1.js |
| slipKey | 31624 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31626 | 155 | — | 0460-statistics-1.js |
| importDecode | 31798 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31816 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31837 | 7 | — | 0460-statistics-1.js |
| importParse | 31845 | 33 | — | 0460-statistics-1.js |
| importFailText | 31878 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31892 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31907 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31983 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32007 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32013 | 2 | — | 0460-statistics-1.js |
| noteWord | 32017 | 1 | — | 0460-statistics-1.js |
| noteUses | 32019 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32033 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32723 | 9 | — | 0470-statistics-2.js |
| DISTS | 32733 | 7 | — | 0470-statistics-2.js |
| distCheck | 32742 | 7 | — | 0470-statistics-2.js |
| distPdf | 32750 | 14 | — | 0470-statistics-2.js |
| distMoments | 32785 | 7 | — | 0470-statistics-2.js |
| distRange | 32792 | 8 | — | 0470-statistics-2.js |
| distExpr | 32806 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32821 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32841 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32884 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32912 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32928 | 8 | — | 0470-statistics-2.js |
| tickNum | 32936 | 1 | — | 0470-statistics-2.js |
| binStep | 32940 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32951 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32953 | 1 | — | 0470-statistics-2.js |
| statsNow | 32959 | 1 | — | 0470-statistics-2.js |
| statsWith | 32966 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32978 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33001 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33015 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33769 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33775 | 5 | — | 0470-statistics-2.js |
| unitKind | 33793 | 1 | — | 0470-statistics-2.js |
| convUnits | 33796 | 1 | — | 0470-statistics-2.js |
| unitShort | 33798 | 1 | — | 0470-statistics-2.js |
| unitName | 33800 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33802 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33803 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33805 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33807 | 4 | — | 0470-statistics-2.js |
| plainText | 33817 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33819 | 6 | — | 0470-statistics-2.js |
| currencySign | 33826 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33833 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33839 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33841 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33844 | 1 | — | 0470-statistics-2.js |
| unitParts | 33846 | 13 | — | 0470-statistics-2.js |
| unitWords | 33860 | 1 | — | 0470-statistics-2.js |
| unitFind | 33862 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33884 | 33 | — | 0470-statistics-2.js |
| openConverter | 33919 | 5 | — | 0470-statistics-2.js |
| convertPane | 33931 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33938 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34400 | 6 | — | 0480-tools-1.js |
| toolTexts | 34411 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34424 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34433 | 4 | — | 0480-tools-1.js |
| toolMoment | 34442 | 1 | — | 0480-tools-1.js |
| toolCopy | 34443 | 1 | — | 0480-tools-1.js |
| toolKeep | 34444 | 1 | — | 0480-tools-1.js |
| toolMemo | 34446 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34447 | 1 | — | 0480-tools-1.js |
| itApi | 34448 | 8 | — | 0480-tools-1.js |
| loadCAD | 34457 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34463 | 4 | — | 0480-tools-1.js |
| cadApi | 34467 | 12 | — | 0480-tools-1.js |
| openCAD | 34479 | 4 | — | 0480-tools-1.js |
| pickCad | 34485 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34510 | 8 | — | 0480-tools-1.js |
| cadArrived | 34518 | 26 | — | 0480-tools-1.js |
| loadAR | 34545 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34548 | 4 | — | 0480-tools-1.js |
| arApi | 34554 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34561 | 3 | — | 0480-tools-1.js |
| loadTech | 34567 | 4 | — | 0480-tools-1.js |
| jsonOf | 34571 | 1 | — | 0480-tools-1.js |
| techApi | 34572 | 23 | — | 0480-tools-1.js |
| openTech | 34595 | 3 | — | 0480-tools-1.js |
| openToolLine | 34599 | 1 | — | 0480-tools-1.js |
| itKindOf | 34604 | 17 | — | 0480-tools-1.js |
| itWork | 34621 | 4 | — | 0480-tools-1.js |
| itPreview | 34626 | 8 | — | 0480-tools-1.js |
| itCommit | 34635 | 13 | — | 0480-tools-1.js |
| updateItBand | 34651 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34667 | 3 | — | 0480-tools-1.js |
| useTool | 34670 | 12 | — | 0480-tools-1.js |
| toolRow | 34682 | 5 | — | 0480-tools-1.js |
| openTools | 34687 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34754 | 2 | — | 0480-tools-1.js |
| PV | 34757 | 23 | — | 0480-tools-1.js |
| PHYS | 34782 | 146 | — | 0480-tools-1.js |
| typedSig | 34930 | 8 | — | 0480-tools-1.js |
| sigRound | 34942 | 17 | — | 0480-tools-1.js |
| unitShow | 34960 | 1 | — | 0480-tools-1.js |
| supNum | 34961 | 1 | — | 0480-tools-1.js |
| unitDim | 34964 | 8 | — | 0480-tools-1.js |
| closedExpr | 34975 | 1 | — | 0480-tools-1.js |
| physValue | 34976 | 16 | — | 0480-tools-1.js |
| physParse | 34993 | 6 | — | 0480-tools-1.js |
| physAsk | 35012 | 1 | — | 0480-tools-1.js |
| physGate | 35014 | 21 | — | 0480-tools-1.js |
| physSolve | 35035 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35087 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35284 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35285 | 1 | — | 0480-tools-1.js |
| prRng | 35288 | 5 | — | 0480-tools-1.js |
| prGcd | 35293 | 1 | — | 0480-tools-1.js |
| prQ | 35294 | 1 | — | 0480-tools-1.js |
| prQtext | 35295 | 1 | — | 0480-tools-1.js |
| prPoly | 35298 | 9 | — | 0480-tools-1.js |
| prMake | 35308 | 75 | — | 0480-tools-1.js |
| prSteps | 35384 | 1 | — | 0480-tools-1.js |
| prAsk | 35385 | 6 | — | 0480-tools-1.js |
| prAnswer | 35392 | 8 | — | 0480-tools-1.js |
| prParts | 35401 | 7 | — | 0480-tools-1.js |
| prJudge | 35409 | 23 | — | 0480-tools-1.js |
| prHint | 35433 | 11 | — | 0480-tools-1.js |
| prRedo | 35444 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35445 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35446 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35450 | 2 | — | 0480-tools-1.js |
| prIsIT | 35452 | 1 | — | 0480-tools-1.js |
| prSub | 35453 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35454 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35455 | 76 | — | 0480-tools-1.js |
| prAskIT | 35531 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35557 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35569 | 18 | — | 0480-tools-1.js |
| prHintIT | 35588 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35616 | 32 | — | 0480-tools-1.js |
| itGoName | 35764 | 6 | — | 0490-tools-2.js |
| itGo | 35770 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35775 | 23 | — | 0490-tools-2.js |
| openITIndex | 35798 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35812 | 13 | — | 0490-tools-2.js |
| prPrint | 35825 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35835 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35945 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36029 | 1 | — | 0490-tools-2.js |
| cardOf | 36038 | 1 | — | 0490-tools-2.js |
| levelName | 36039 | 1 | — | 0490-tools-2.js |
| openLearn | 36040 | 31 | — | 0490-tools-2.js |
| cardGraph | 36072 | 37 | — | 0490-tools-2.js |
| cardExample | 36113 | 18 | — | 0490-tools-2.js |
| cardSection | 36131 | 1 | — | 0490-tools-2.js |
| symLearned | 36148 | 1 | — | 0490-tools-2.js |
| symDictInto | 36149 | 25 | — | 0490-tools-2.js |
| symExample | 36178 | 7 | — | 0490-tools-2.js |
| symSlider | 36186 | 28 | — | 0490-tools-2.js |
| openSymCard | 36215 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36242 | 33 | — | 0490-tools-2.js |
| openCard | 36276 | 35 | — | 0490-tools-2.js |
| autoArgs | 36312 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36313 | 27 | — | 0490-tools-2.js |
| keyWhere | 36344 | 8 | — | 0490-tools-2.js |
| howShown | 36352 | 1 | — | 0490-tools-2.js |
| howGo | 36353 | 1 | — | 0490-tools-2.js |
| howRow | 36354 | 9 | — | 0490-tools-2.js |
| cardForLine | 36364 | 24 | — | 0490-tools-2.js |
| cardKeys | 36389 | 1 | — | 0490-tools-2.js |
| cardHow | 36394 | 7 | — | 0490-tools-2.js |
| lsE | 36402 | 1 | — | 0490-tools-2.js |
| lsS | 36403 | 1 | — | 0490-tools-2.js |
| ownText | 36405 | 1 | — | 0490-tools-2.js |
| lessonFill | 36416 | 10 | — | 0490-tools-2.js |
| prHow | 36428 | 1 | — | 0490-tools-2.js |
| unitSheet | 36431 | 10 | — | 0490-tools-2.js |
| newestLine | 36444 | 1 | — | 0490-tools-2.js |
| openToolId | 36445 | 1 | — | 0490-tools-2.js |
| open3dTry | 36446 | 7 | — | 0490-tools-2.js |
| needLine | 36453 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36454 | 36 | — | 0490-tools-2.js |
| openAppCard | 36490 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36509 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36514 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36522 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36534 | 8 | — | 0500-lists.js |
| openLists | 36542 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36566 | 2 | — | 0510-result-actions.js |
| copyActs | 36568 | 1 | — | 0510-result-actions.js |
| valueSheet | 36569 | 6 | — | 0510-result-actions.js |
| resultSheet | 36583 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36596 | 7 | — | 0510-result-actions.js |
| keepResult | 36611 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36621 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36797 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37005 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37047 | 1 | — | 0520-settings.js |
| updateChips | 37048 | 12 | — | 0520-settings.js |
| fitBar | 37068 | 6 | — | 0520-settings.js |
| fitEntry | 37093 | 27 | — | 0520-settings.js |
| fieldInSight | 37122 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37132 | 10 | — | 0520-settings.js |
| precisionOther | 37143 | 6 | — | 0520-settings.js |
| cycle | 37149 | 7 | — | 0520-settings.js |
| quickNow | 37160 | 1 | — | 0520-settings.js |
| quickSheet | 37161 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37183 | 6 | — | 0520-settings.js |
| saveSettings | 37194 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37212 | 5 | — | 0530-about.js |
| shareApp | 37218 | 6 | — | 0530-about.js |
| sendFeedback | 37226 | 9 | — | 0530-about.js |
| openAbout | 37235 | 53 | — | 0530-about.js |
| loadLicenses | 37289 | 10 | — | 0530-about.js |
| openLicenses | 37299 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37328 | 1 | — | 0540-pro.js |
| proPrompt | 37334 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37371 | 5 | — | 0540-pro.js |
| openTerms | 37379 | 1 | — | 0540-pro.js |
| cautionLine | 37385 | 4 | — | 0540-pro.js |
| joinSentences | 37390 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37395 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37407 | 1 | — | 0540-pro.js |
| PRO_LINE | 37409 | 24 | — | 0540-pro.js |
| PRO_INFO | 37434 | 32 | — | 0540-pro.js |
| proFeatures | 37470 | 7 | — | 0540-pro.js |
| proIco | 37500 | 6 | — | 0540-pro.js |
| freeFeatures | 37507 | 6 | — | 0540-pro.js |
| openPro | 37513 | 7 | — | 0540-pro.js |
| proStrip | 37524 | 18 | — | 0540-pro.js |
| fillPro | 37542 | 78 | — | 0540-pro.js |
| buyPro | 37620 | 4 | — | 0540-pro.js |
| restorePro | 37624 | 5 | — | 0540-pro.js |
| proChanged | 37630 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37646 | 30 | — | 0550-export.js |
| plainNumber | 37681 | 4 | — | 0550-export.js |
| clearHistImport | 37693 | 4 | histImport | 0550-export.js |
| importHistory | 37697 | 6 | histImport | 0550-export.js |
| csvContext | 37718 | 6 | — | 0550-export.js |
| readContext | 37724 | 13 | — | 0550-export.js |
| mapSnapshot | 37737 | 1 | — | 0550-export.js |
| fitFormOk | 37742 | 1 | — | 0550-export.js |
| histArith | 37743 | 1 | — | 0550-export.js |
| histValueOk | 37744 | 1 | — | 0550-export.js |
| saysExact | 37747 | 1 | — | 0550-export.js |
| keptValueOk | 37748 | 1 | — | 0550-export.js |
| histDec | 37756 | 1 | — | 0550-export.js |
| histKindCell | 37764 | 1 | — | 0550-export.js |
| histValueCell | 37772 | 1 | — | 0550-export.js |
| histSolFits | 37775 | 9 | — | 0550-export.js |
| histValueFits | 37787 | 21 | — | 0550-export.js |
| histToolFromFile | 37812 | 15 | — | 0550-export.js |
| exprForm | 37831 | 1 | — | 0550-export.js |
| histKeyExpr | 37832 | 1 | — | 0550-export.js |
| histFromComma | 37834 | 7 | — | 0550-export.js |
| histFromFile | 37845 | 6 | — | 0550-export.js |
| histExprFromFile | 37854 | 4 | — | 0550-export.js |
| histMinute | 37860 | 1 | — | 0550-export.js |
| histFileSame | 37873 | 23 | — | 0550-export.js |
| histAnswerKey | 37899 | 6 | — | 0550-export.js |
| histSameLine | 37908 | 2 | — | 0550-export.js |
| renumberRead | 37914 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37929 | 6 | — | 0550-export.js |
| parseHistoryFile | 37936 | 98 | — | 0550-export.js |
| histCsvKey | 38059 | 1 | — | 0550-export.js |
| readHistoryFile | 38068 | 85 | histPinned | 0550-export.js |
| historyFileText | 38157 | 1 | — | 0550-export.js |
| exportHistory | 38160 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38184 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38189 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38197 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38207 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38213 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38222 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38240 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38270 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38293 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38305 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38316 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38354 | 7 | — | 0570-back-pause.js |
| resetKeys | 38365 | 5 | — | 0570-back-pause.js |
| resetSheet | 38370 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38395 | 12 | — | 0570-back-pause.js |
| undoReady | 38409 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38413 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38415 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38418 | 7 | — | 0570-back-pause.js |
| resetAll | 38425 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38455 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38464 | 23 | — | 0570-back-pause.js |
| defsOf | 38487 | 1 | — | 0570-back-pause.js |
| namesGone | 38489 | 10 | — | 0570-back-pause.js |
| putBackLater | 38502 | 7 | — | 0570-back-pause.js |
| lostSheet | 38511 | 10 | — | 0570-back-pause.js |
| resetUndo | 38521 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38582 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38591 | 4 | — | 0570-back-pause.js |
| plainObj | 38595 | 1 | — | 0570-back-pause.js |
| keptInner | 38597 | 1 | — | 0570-back-pause.js |
| nameOk | 38599 | 1 | — | 0570-back-pause.js |
| textOk | 38600 | 1 | — | 0570-back-pause.js |
| defVarOk | 38601 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38602 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38605 | 2 | — | 0570-back-pause.js |
| backupValue | 38608 | 57 | — | 0570-back-pause.js |
| backupCheck | 38668 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38717 | 4 | — | 0570-back-pause.js |
| utf8Size | 38742 | 10 | — | 0570-back-pause.js |
| megabytes | 38752 | 1 | — | 0570-back-pause.js |
| groupedInt | 38753 | 1 | — | 0570-back-pause.js |
| backupOver | 38755 | 35 | — | 0570-back-pause.js |
| backupData | 38791 | 24 | — | 0570-back-pause.js |
| backupExport | 38815 | 31 | — | 0570-back-pause.js |
| backupSaved | 38847 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38861 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38879 | 13 | — | 0570-back-pause.js |
| backupArrived | 38893 | 7 | — | 0570-back-pause.js |
| backupSheet | 38901 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38931 | 1 | — | 0570-back-pause.js |
| defineEach | 38933 | 13 | — | 0570-back-pause.js |
| backupApply | 38946 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38997 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38998 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39031 | 3 | — | 0580-boot.js |
| activeSkin | 39034 | 1 | — | 0580-boot.js |
| skinFace | 39036 | 6 | — | 0580-boot.js |
| openSettingAt | 39043 | 8 | — | 0580-boot.js |
| openThemes | 39052 | 5 | — | 0580-boot.js |
| closeSkinTip | 39062 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39063 | 21 | skinTip | 0580-boot.js |
| tellBars | 39087 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39097 | 7 | — | 0580-boot.js |
| addKeyHint | 39105 | 4 | — | 0580-boot.js |
| syncKeyHints | 39109 | 6 | — | 0580-boot.js |
| fitKeyHints | 39117 | 13 | — | 0580-boot.js |
| applyTheme | 39131 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39162 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39187 | 19 | — | 0580-boot.js |
| chooseLanguage | 39209 | 5 | — | 0580-boot.js |
| langAutoLabel | 39215 | 5 | — | 0580-boot.js |
| langAutoNote | 39220 | 1 | — | 0580-boot.js |
| setLanguage | 39221 | 25 | — | 0580-boot.js |
| laterScript | 39274 | 19 | — | 0580-boot.js |
| holdTaps | 39295 | 18 | — | 0580-boot.js |
| readKatex | 39314 | 19 | — | 0580-boot.js |
| afterStart | 39334 | 1 | — | 0580-boot.js |
| boot | 39335 | 34 | — | 0580-boot.js |
| startEngine | 39371 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39373 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39418 | 7 | — | 0580-boot.js |
