# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,422、ページの関数の一番上の関数 1,809、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24810 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32989 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32007 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26230 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5787 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33912 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24554 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27685 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29810 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14880 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36769 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18262 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26900 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23639 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9766 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20945 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35060 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22632 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21717 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18485 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12284 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23431 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31600 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28114 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19049 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34755 | 146 | tools | 0480-tools-1.js |
| revShells | 17741 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18005 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5083 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15584 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12454 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1903 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2898 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1724 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11508 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1910 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2403 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28295 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8876 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2865 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28408 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31879 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1907 | 59 | 2 | keepLine, releaseKept |
| histSel | 1884 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1912 | 8 | 2 | liveCell, liveCellOff |
| page | 2194 | 8 | 2 | setPage, settingsChanged |
| sugData | 13622 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1886 | 5 | 2 | memAdd, memOp |
| backupTip | 38968 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1884 | 4 | 2 | closeNews, showNews |
| fromBand | 1913 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5709 | 4 | 2 | commit, commitWork |
| stopping | 5709 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39033 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1884 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1912 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1983 | 2 | 2 | autoFold, foldKeys |
| refitT | 879 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 963 | 1 | 2 | openSettings, saveSettings |
| livePending | 1911 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3628 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5709 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 12943 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13622 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37662 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38276 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29226 | 4 | 1 | digitsMark |
| histReveal | 1916 | 3 | 1 | revealHistLine |
| pinch | 2043 | 3 | 1 | bindPinch |
| engineName | 37174 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1911 | 2 | 1 | showPreview |
| progEl | 2575 | 2 | 1 | progBand |
| rpnEl | 2775 | 2 | 1 | rpnPaint |
| previewTimer | 3628 | 2 | 1 | exprChanged |
| busyTimer | 5709 | 2 | 1 | commitWork |
| flashTimer | 6080 | 2 | 1 | flashRecorded |
| iRad | 15995 | 2 | 1 | computeCurveSolid |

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
| noteField | 3635 | 9 | — | 0090-elements-2.js |
| stepField | 3644 | 13 | — | 0090-elements-2.js |
| syncTyping | 3659 | 1 | — | 0090-elements-2.js |
| exprChanged | 3660 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3681 | 1 | — | 0090-elements-2.js |
| asRead | 3682 | 1 | — | 0090-elements-2.js |
| treeProblem | 3684 | 23 | — | 0090-elements-2.js |
| isOpen | 3708 | 1 | — | 0090-elements-2.js |
| updateMathView | 3712 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3745 | 9 | — | 0090-elements-2.js |
| mathMarks | 3757 | 9 | — | 0090-elements-2.js |
| naturalSource | 3772 | 8 | — | 0090-elements-2.js |
| revealAt | 3780 | 10 | — | 0090-elements-2.js |
| revealIn | 3791 | 5 | — | 0090-elements-2.js |
| inputNotes | 3842 | 72 | — | 0090-elements-2.js |
| withNotes | 3916 | 10 | — | 0090-elements-2.js |
| previewFor | 3928 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3953 | 9 | — | 0090-elements-2.js |
| previewRefs | 3965 | 9 | — | 0090-elements-2.js |
| stopPreview | 3976 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3977 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4016 | 17 | — | 0090-elements-2.js |
| resultOf | 4035 | 1 | — | 0090-elements-2.js |
| shownText | 4036 | 6 | — | 0090-elements-2.js |
| displayResult | 4042 | 7 | — | 0090-elements-2.js |
| typedAgain | 4053 | 5 | — | 0090-elements-2.js |
| copyResultText | 4058 | 5 | — | 0090-elements-2.js |
| latexOf | 4066 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4100 | 20 | — | 0090-elements-2.js |
| ungroupText | 4122 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4128 | 4 | — | 0090-elements-2.js |
| resultText | 4132 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4143 | 40 | — | 0090-elements-2.js |
| supText | 4196 | 1 | — | 0090-elements-2.js |
| topApprox | 4198 | 13 | — | 0090-elements-2.js |
| answerWords | 4214 | 6 | — | 0090-elements-2.js |
| resultLines | 4221 | 7 | — | 0090-elements-2.js |
| hasUnits | 4229 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4237 | 7 | — | 0090-elements-2.js |
| numberNodes | 4247 | 41 | — | 0090-elements-2.js |
| plainInto | 4289 | 14 | — | 0090-elements-2.js |
| groupText | 4309 | 14 | — | 0090-elements-2.js |
| mathWords | 4327 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4391 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4422 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4459 | 7 | — | 0090-elements-2.js |
| showResult | 4466 | 20 | — | 0090-elements-2.js |
| showReply | 4486 | 1 | — | 0090-elements-2.js |
| fitLines | 4489 | 34 | — | 0090-elements-2.js |
| isMathWord | 4526 | 1 | — | 0090-elements-2.js |
| mathResult | 4529 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4740 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4741 | 6 | — | 0090-elements-2.js |
| argName | 4827 | 8 | — | 0090-elements-2.js |
| argNames | 4835 | 1 | — | 0090-elements-2.js |
| kindText | 4836 | 7 | — | 0090-elements-2.js |
| localMessage | 4845 | 16 | — | 0090-elements-2.js |
| sayable | 4869 | 1 | — | 0090-elements-2.js |
| POLE | 4870 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4871 | 1 | — | 0090-elements-2.js |
| typedCall | 4873 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4877 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4888 | 1 | — | 0100-giac-1.js |
| casKind | 4892 | 4 | — | 0100-giac-1.js |
| lateReply | 4896 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4898 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4911 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4912 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4922 | 7 | — | 0100-giac-1.js |
| casHint | 4930 | 13 | — | 0100-giac-1.js |
| casLoad | 4946 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4950 | 9 | — | 0100-giac-1.js |
| casFailText | 4961 | 1 | — | 0100-giac-1.js |
| casPlain | 4968 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4969 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4974 | 6 | — | 0100-giac-1.js |
| casChecks | 4983 | 1 | — | 0100-giac-1.js |
| casSame | 4984 | 1 | — | 0100-giac-1.js |
| casClose | 4984 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4985 | 1 | — | 0100-giac-1.js |
| casCheck | 4985 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4992 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5022 | 21 | — | 0100-giac-1.js |
| casAngled | 5048 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5054 | 16 | — | 0100-giac-1.js |
| casSigned | 5073 | 9 | — | 0100-giac-1.js |
| casTry | 5083 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5231 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5254 | 65 | — | 0100-giac-1.js |
| whyNone | 5320 | 6 | — | 0100-giac-1.js |
| topArgs | 5327 | 10 | — | 0100-giac-1.js |
| orderNote | 5339 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5342 | 1 | — | 0100-giac-1.js |
| engineForm | 5343 | 1 | — | 0100-giac-1.js |
| exactAgain | 5354 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5365 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5403 | 15 | — | 0100-giac-1.js |
| quantityName | 5418 | 1 | — | 0100-giac-1.js |
| dimText | 5420 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5432 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5442 | 11 | — | 0100-giac-1.js |
| targetOf | 5454 | 19 | — | 0100-giac-1.js |
| dimSum | 5474 | 1 | — | 0100-giac-1.js |
| powersOf | 5475 | 1 | — | 0100-giac-1.js |
| sourceOf | 5477 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5496 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5497 | 1 | — | 0100-giac-1.js |
| otherKind | 5498 | 1 | — | 0100-giac-1.js |
| nearKind | 5501 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5559 | 25 | — | 0100-giac-1.js |
| showPreview | 5592 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5604 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5605 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5606 | 39 | — | 0100-giac-1.js |
| inchHint | 5648 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5662 | 1 | — | 0100-giac-1.js |
| symbolNote | 5665 | 21 | — | 0100-giac-1.js |
| inNote | 5687 | 4 | — | 0100-giac-1.js |
| inchNote | 5691 | 10 | — | 0100-giac-1.js |
| cutMessage | 5702 | 6 | — | 0100-giac-1.js |
| STARTING | 5709 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5724 | 1 | — | 0100-giac-1.js |
| fieldStep | 5725 | 1 | — | 0100-giac-1.js |
| later | 5726 | 1 | — | 0100-giac-1.js |
| waits | 5727 | 1 | — | 0100-giac-1.js |
| commit | 5748 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5767 | 5 | — | 0100-giac-1.js |
| unanswered | 5774 | 7 | — | 0100-giac-1.js |
| exactCame | 5784 | 3 | — | 0100-giac-1.js |
| commitWork | 5787 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6072 | 1 | — | 0100-giac-1.js |
| keptStale | 6073 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6077 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6081 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6091 | 12 | — | 0100-giac-1.js |
| keepLine | 6103 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6144 | 20 | — | 0100-giac-1.js |
| releaseKept | 6166 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6198 | 1 | — | 0100-giac-1.js |
| keptCut | 6205 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6256 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6281 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6314 | 16 | — | 0100-giac-1.js |
| definitionKept | 6332 | 23 | — | 0100-giac-1.js |
| definitionMade | 6355 | 11 | — | 0100-giac-1.js |
| setInput | 6366 | 12 | — | 0100-giac-1.js |
| hasAns | 6384 | 1 | — | 0110-giac-2.js |
| ansResolved | 6385 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6406 | 7 | — | 0110-giac-2.js |
| announce | 6438 | 7 | — | 0110-giac-2.js |
| formBoxes | 6471 | 1 | — | 0110-giac-2.js |
| cfRow | 6473 | 1 | — | 0110-giac-2.js |
| cfCol | 6474 | 1 | — | 0110-giac-2.js |
| cfOp | 6475 | 1 | — | 0110-giac-2.js |
| cfBig | 6476 | 1 | — | 0110-giac-2.js |
| cfT | 6477 | 1 | — | 0110-giac-2.js |
| cfLbl | 6478 | 1 | — | 0110-giac-2.js |
| textWidth | 6578 | 1 | — | 0110-giac-2.js |
| cfTeX | 6580 | 1 | — | 0110-giac-2.js |
| renderTeX | 6581 | 4 | — | 0110-giac-2.js |
| scanBox | 6589 | 11 | — | 0110-giac-2.js |
| boxText | 6601 | 5 | — | 0110-giac-2.js |
| asUnknown | 6609 | 5 | — | 0110-giac-2.js |
| formUnknown | 6617 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6619 | 9 | — | 0110-giac-2.js |
| formVar | 6629 | 5 | — | 0110-giac-2.js |
| formValue | 6634 | 10 | — | 0110-giac-2.js |
| eqNames | 6645 | 4 | — | 0110-giac-2.js |
| countEq | 6649 | 1 | — | 0110-giac-2.js |
| formProblems | 6651 | 36 | — | 0110-giac-2.js |
| formMissing | 6688 | 9 | — | 0110-giac-2.js |
| openForm | 6698 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6821 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6883 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6907 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6957 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6961 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6996 | 7 | — | 0110-giac-2.js |
| showCellPos | 7003 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7008 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7037 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7047 | 1 | — | 0110-giac-2.js |
| buildEquations | 7048 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7082 | 2 | — | 0110-giac-2.js |
| removeEquation | 7084 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7095 | 6 | — | 0110-giac-2.js |
| eqSide | 7102 | 5 | — | 0110-giac-2.js |
| solveExpr | 7107 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7121 | 4 | — | 0110-giac-2.js |
| closeForm | 7125 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7137 | 4 | — | 0110-giac-2.js |
| focusBox | 7144 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7153 | 11 | — | 0110-giac-2.js |
| formEnter | 7167 | 17 | — | 0110-giac-2.js |
| formChanged | 7184 | 68 | — | 0110-giac-2.js |
| revealResult | 7256 | 14 | — | 0110-giac-2.js |
| formInsert | 7271 | 17 | — | 0110-giac-2.js |
| formCalculate | 7288 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7321 | 8 | — | 0110-giac-2.js |
| formRestore | 7329 | 8 | — | 0110-giac-2.js |
| formRemember | 7338 | 19 | — | 0110-giac-2.js |
| keepDraft | 7360 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7365 | 5 | — | 0110-giac-2.js |
| formStep | 7371 | 14 | — | 0110-giac-2.js |
| formClear | 7385 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7396 | 23 | — | 0110-giac-2.js |
| matrixCells | 7420 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7430 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7443 | 8 | — | 0110-giac-2.js |
| tableIn | 7460 | 18 | — | 0110-giac-2.js |
| splitRow | 7478 | 1 | — | 0110-giac-2.js |
| pasteValue | 7494 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7502 | 10 | — | 0110-giac-2.js |
| pastedValues | 7513 | 7 | — | 0110-giac-2.js |
| pastedCells | 7521 | 8 | — | 0110-giac-2.js |
| pasteText | 7531 | 6 | — | 0110-giac-2.js |
| clipApi | 7540 | 1 | — | 0110-giac-2.js |
| clipShow | 7543 | 4 | — | 0110-giac-2.js |
| clipLook | 7547 | 8 | — | 0110-giac-2.js |
| clipPaste | 7555 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7568 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7637 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7646 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7675 | 27 | — | 0110-giac-2.js |
| parseBlock | 7703 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7717 | 21 | — | 0110-giac-2.js |
| formPaste | 7738 | 28 | — | 0110-giac-2.js |
| splitTop | 7768 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7779 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7822 | 9 | — | 0110-giac-2.js |
| hasX | 7837 | 1 | — | 0110-giac-2.js |
| r6 | 7838 | 1 | — | 0110-giac-2.js |
| eqVars | 7839 | 4 | — | 0110-giac-2.js |
| formGraphable | 7843 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7863 | 12 | — | 0110-giac-2.js |
| around | 7875 | 1 | — | 0110-giac-2.js |
| pairText | 7877 | 1 | — | 0110-giac-2.js |
| formGraph | 7878 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7962 | 11 | — | 0120-giac-3.js |
| plotSystem | 7974 | 15 | — | 0120-giac-3.js |
| matrixRows | 8000 | 15 | — | 0120-giac-3.js |
| graphRoute | 8015 | 39 | — | 0120-giac-3.js |
| graphOf | 8054 | 23 | — | 0120-giac-3.js |
| graphLabel | 8078 | 2 | — | 0120-giac-3.js |
| plottable | 8085 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8094 | 1 | — | 0120-giac-3.js |
| beforeClose | 8096 | 4 | — | 0120-giac-3.js |
| selectBox | 8102 | 17 | — | 0120-giac-3.js |
| firstPart | 8121 | 1 | — | 0120-giac-3.js |
| referenceParts | 8135 | 1 | — | 0120-giac-3.js |
| referenceText | 8136 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8137 | 1 | — | 0120-giac-3.js |
| lineRefs | 8139 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8140 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8167 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8189 | 1 | — | 0120-giac-3.js |
| asValue | 8192 | 1 | — | 0120-giac-3.js |
| refsPut | 8194 | 23 | — | 0120-giac-3.js |
| putAns | 8223 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8234 | 1 | — | 0120-giac-3.js |
| isOwnName | 8245 | 1 | — | 0120-giac-3.js |
| ansApart | 8246 | 1 | — | 0120-giac-3.js |
| ansFixed | 8247 | 12 | — | 0120-giac-3.js |
| ansNot | 8259 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8273 | 1 | — | 0120-giac-3.js |
| hasConstant | 8306 | 4 | — | 0120-giac-3.js |
| rowValue | 8311 | 9 | — | 0120-giac-3.js |
| wrapValue | 8325 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8328 | 7 | — | 0120-giac-3.js |
| roundHowText | 8336 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8342 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8348 | 1 | — | 0120-giac-3.js |
| sureZeros | 8353 | 5 | — | 0120-giac-3.js |
| farFrom | 8359 | 8 | — | 0120-giac-3.js |
| halfUlp | 8368 | 1 | — | 0120-giac-3.js |
| keptValue | 8376 | 11 | — | 0120-giac-3.js |
| applyUnc | 8389 | 1 | — | 0120-giac-3.js |
| settlePM | 8394 | 1 | — | 0120-giac-3.js |
| settleUnc | 8399 | 24 | — | 0120-giac-3.js |
| pmRight | 8440 | 1 | — | 0120-giac-3.js |
| lossKind | 8441 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8456 | 1 | — | 0120-giac-3.js |
| lossFound | 8460 | 18 | — | 0120-giac-3.js |
| settleLoss | 8480 | 35 | — | 0120-giac-3.js |
| lossPreview | 8517 | 6 | — | 0120-giac-3.js |
| decParts | 8525 | 1 | — | 0120-giac-3.js |
| sigDigits | 8527 | 1 | — | 0120-giac-3.js |
| roundSig | 8529 | 1 | — | 0120-giac-3.js |
| decAgree | 8531 | 1 | — | 0120-giac-3.js |
| curPrecision | 8533 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8537 | 1 | — | 0120-giac-3.js |
| ansBack | 8553 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8571 | 1 | — | 0120-giac-3.js |
| bigGet | 8577 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8580 | 1 | — | 0120-giac-3.js |
| bigTried | 8581 | 1 | — | 0120-giac-3.js |
| hpGet | 8582 | 1 | — | 0120-giac-3.js |
| selUnc | 8586 | 5 | — | 0120-giac-3.js |
| lineUsable | 8592 | 1 | — | 0120-giac-3.js |
| refApprox | 8594 | 7 | — | 0120-giac-3.js |
| refineRefs | 8605 | 36 | — | 0120-giac-3.js |
| askExact | 8651 | 8 | — | 0120-giac-3.js |
| askValue | 8659 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8675 | 23 | — | 0120-giac-3.js |
| knowSure | 8700 | 26 | — | 0120-giac-3.js |
| sureRefs | 8727 | 6 | — | 0120-giac-3.js |
| lineAgain | 8738 | 1 | — | 0120-giac-3.js |
| ungrouped | 8739 | 1 | — | 0120-giac-3.js |
| bigExact | 8740 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8781 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8793 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8799 | 4 | — | 0120-giac-3.js |
| insertResult | 8804 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8843 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8852 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8854 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8860 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8861 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8869 | 1 | — | 0120-giac-3.js |
| renderHistory | 8877 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8916 | 6 | — | 0120-giac-3.js |
| drawOlder | 8922 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8940 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8944 | 12 | — | 0120-giac-3.js |
| historyItem | 8957 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9020 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9046 | 16 | — | 0120-giac-3.js |
| oneItems | 9069 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9070 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9071 | 11 | — | 0120-giac-3.js |
| oneLines | 9082 | 14 | — | 0120-giac-3.js |
| edgeFade | 9098 | 6 | — | 0120-giac-3.js |
| fadeSel | 9108 | 1 | — | 0120-giac-3.js |
| fadesIn | 9109 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9122 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9134 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9165 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9217 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9218 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9226 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9261 | 1 | — | 0120-giac-3.js |
| historyMenu | 9262 | 93 | — | 0120-giac-3.js |
| functionOfX | 9358 | 8 | — | 0120-giac-3.js |
| outerParens | 9367 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9386 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9445 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9455 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9465 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9478 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9483 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9495 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9497 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9510 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9513 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9533 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9539 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9540 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9547 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9577 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9578 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9582 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9600 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9718 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9766 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9957 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10019 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10054 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10075 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11189 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11203 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11206 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11212 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11213 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11230 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11234 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11235 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11247 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11257 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11319 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11359 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11492 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11534 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11541 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11542 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11554 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11555 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11556 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11557 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11563 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11589 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11603 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11610 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11626 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11695 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11737 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11746 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11755 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11764 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11774 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11790 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11798 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11804 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11820 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11825 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11837 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11838 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11840 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11843 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11849 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11862 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11863 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11865 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11872 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11893 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11904 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11909 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11930 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11940 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11950 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11957 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11965 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11966 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12015 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12019 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12029 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12078 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12096 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12097 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12098 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12099 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12102 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12107 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12114 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12117 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12130 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12132 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12143 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12151 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12179 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12181 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12195 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12211 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12245 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12259 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12266 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12267 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12279 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12284 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12446 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12456 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12474 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12483 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12504 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12510 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12531 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12537 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12547 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12562 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12594 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12599 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12638 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12668 | 4 | — | 0150-a-line-of-the.js |
| layers | 12672 | 17 | — | 0150-a-line-of-the.js |
| panel | 12691 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12736 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12811 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12819 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12836 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12887 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12917 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12944 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12949 | 14 | — | 0160-examples.js |
| runStarter | 12963 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12973 | 1 | — | 0160-examples.js |
| useExample | 13115 | 4 | — | 0160-examples.js |
| openExamples | 13119 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13155 | 8 | — | 0170-catalogs.js |
| readCatalog | 13170 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13236 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13244 | 7 | — | 0170-catalogs.js |
| catName | 13292 | 1 | — | 0170-catalogs.js |
| openCatalog | 13462 | 67 | — | 0170-catalogs.js |
| localName | 13534 | 8 | — | 0170-catalogs.js |
| catalogRow | 13542 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13582 | 6 | — | 0170-catalogs.js |
| argSep | 13590 | 1 | — | 0170-catalogs.js |
| syntaxText | 13591 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13602 | 4 | — | 0170-catalogs.js |
| useItem | 13606 | 5 | — | 0170-catalogs.js |
| unitText | 13649 | 5 | — | 0170-catalogs.js |
| loadSugData | 13654 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13661 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13689 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13705 | 15 | — | 0170-catalogs.js |
| unitsIn | 13722 | 14 | — | 0170-catalogs.js |
| unitNote | 13736 | 1 | — | 0170-catalogs.js |
| conversionChips | 13774 | 13 | — | 0170-catalogs.js |
| nameChips | 13789 | 40 | — | 0170-catalogs.js |
| unitCategory | 13830 | 4 | — | 0170-catalogs.js |
| showSuggest | 13834 | 11 | — | 0170-catalogs.js |
| applySuggest | 13846 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13873 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13915 | 62 | — | 0170-catalogs.js |
| argContext | 13983 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14001 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14038 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14070 | 1 | — | 0180-plot.js |
| topParts | 14072 | 12 | — | 0180-plot.js |
| topEquals | 14085 | 9 | — | 0180-plot.js |
| polarText | 14095 | 1 | — | 0180-plot.js |
| lineItems | 14097 | 28 | — | 0180-plot.js |
| equal2dKey | 14129 | 1 | — | 0180-plot.js |
| equal2dFor | 14130 | 9 | — | 0180-plot.js |
| plotItems | 14139 | 7 | — | 0180-plot.js |
| itemDefines | 14149 | 1 | — | 0180-plot.js |
| boxKind | 14164 | 1 | — | 0180-plot.js |
| tRange | 14166 | 1 | — | 0180-plot.js |
| sampleCurve | 14168 | 28 | — | 0180-plot.js |
| marchCells | 14198 | 48 | — | 0180-plot.js |
| gridAxis | 14246 | 1 | — | 0180-plot.js |
| computeImplicit | 14248 | 50 | — | 0180-plot.js |
| implicitWindow | 14299 | 8 | — | 0180-plot.js |
| shownExpr | 14310 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14322 | 1 | — | 0190-sliders.js |
| fkLetters | 14325 | 4 | — | 0190-sliders.js |
| sliderLetters | 14329 | 10 | — | 0190-sliders.js |
| withSliders | 14340 | 4 | — | 0190-sliders.js |
| sliderOf | 14347 | 9 | — | 0190-sliders.js |
| sliderSet | 14356 | 5 | — | 0190-sliders.js |
| sliderValues | 14361 | 5 | — | 0190-sliders.js |
| sliderShown | 14366 | 1 | — | 0190-sliders.js |
| sliderBox | 14369 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14497 | 22 | — | 0190-sliders.js |
| sliderGif | 14521 | 39 | — | 0190-sliders.js |
| frameWithBand | 14561 | 12 | — | 0190-sliders.js |
| closedCurve | 14575 | 6 | — | 0190-sliders.js |
| selfCrossings | 14587 | 35 | — | 0190-sliders.js |
| crossesItself | 14622 | 40 | — | 0190-sliders.js |
| polarCover | 14671 | 42 | — | 0190-sliders.js |
| overlapShare | 14713 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14753 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14784 | 1 | — | 0190-sliders.js |
| curveValue | 14785 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14806 | 23 | — | 0190-sliders.js |
| computeCurves | 14829 | 12 | — | 0190-sliders.js |
| curvesBox | 14842 | 8 | — | 0190-sliders.js |
| drawCurves | 14850 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14870 | 10 | — | 0190-sliders.js |
| openPlot | 14880 | 213 | — | 0190-sliders.js |
| openPlotWith | 15101 | 30 | — | 0190-sliders.js |
| askEngine | 15136 | 4 | — | 0190-sliders.js |
| askNumber | 15145 | 4 | — | 0190-sliders.js |
| askText | 15151 | 1 | — | 0190-sliders.js |
| withoutC | 15155 | 8 | — | 0190-sliders.js |
| applyPending | 15164 | 45 | — | 0190-sliders.js |
| compute | 15209 | 98 | — | 0190-sliders.js |
| autoView | 15307 | 50 | — | 0190-sliders.js |
| ctlRoom | 15358 | 4 | — | 0190-sliders.js |
| withoutRoom | 15363 | 5 | — | 0190-sliders.js |
| gifRoom | 15369 | 5 | — | 0190-sliders.js |
| niceStep | 15374 | 6 | — | 0190-sliders.js |
| fmt | 15381 | 7 | — | 0190-sliders.js |
| gridValues | 15390 | 8 | — | 0190-sliders.js |
| viewOk | 15399 | 4 | — | 0190-sliders.js |
| draw | 15403 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15514 | 27 | — | 0190-sliders.js |
| shortValue | 15543 | 10 | — | 0190-sliders.js |
| zoom | 15553 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15584 | 134 | — | 0190-sliders.js |
| showPoint | 15718 | 22 | — | 0190-sliders.js |
| setItems | 15741 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15773 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15821 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15822 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15827 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15843 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15847 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15848 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15863 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15892 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15906 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15931 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15993 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15998 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15999 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16001 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16005 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16017 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16031 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16037 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16046 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16072 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16090 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16114 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16126 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16135 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16138 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16140 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16148 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16168 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16191 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16199 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16201 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16215 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16241 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16243 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16249 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16271 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16273 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16293 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16316 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16322 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16329 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16351 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16382 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16388 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16398 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16430 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16450 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16452 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16462 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16480 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16488 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16495 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16512 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16524 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16537 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16539 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16544 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16550 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16551 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16553 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16554 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16561 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16571 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16579 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16631 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16652 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16657 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16665 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16680 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16712 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16781 | 65 | — | 0230-area.js |
| syncAreaBox | 16847 | 8 | — | 0230-area.js |
| setAreaOpen | 16857 | 11 | — | 0230-area.js |
| revToggled | 16870 | 11 | — | 0230-area.js |
| revFailed | 16889 | 6 | — | 0230-area.js |
| revLit | 16895 | 1 | — | 0230-area.js |
| revTo3d | 16896 | 25 | — | 0230-area.js |
| revHint | 16923 | 13 | — | 0230-area.js |
| revReady | 16938 | 7 | — | 0230-area.js |
| buildShapes | 16949 | 27 | — | 0230-area.js |
| buildShapes2d | 16976 | 1 | — | 0230-area.js |
| drawShape2d | 16979 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16991 | 23 | — | 0230-area.js |
| areaG | 17014 | 1 | — | 0230-area.js |
| areaTyped | 17018 | 1 | — | 0230-area.js |
| areaPairChanged | 17019 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17091 | 16 | — | 0230-area.js |
| findCrossings | 17111 | 44 | — | 0230-area.js |
| crossingsOver | 17158 | 12 | — | 0230-area.js |
| short | 17171 | 1 | — | 0230-area.js |
| splitRoots | 17173 | 8 | — | 0230-area.js |
| computeArea | 17184 | 12 | — | 0230-area.js |
| areaNotDrawn | 17197 | 10 | — | 0230-area.js |
| areaKey | 17208 | 4 | — | 0230-area.js |
| showAreaMode | 17212 | 7 | — | 0230-area.js |
| setAreaMode | 17219 | 11 | — | 0230-area.js |
| revealArea | 17231 | 9 | — | 0230-area.js |
| computeAreaOnly | 17241 | 95 | — | 0230-area.js |
| seriesY | 17338 | 11 | — | 0230-area.js |
| drawArea | 17349 | 88 | — | 0230-area.js |
| fmtK | 17438 | 5 | — | 0230-area.js |
| revState | 17444 | 4 | — | 0230-area.js |
| revUndoable | 17448 | 12 | — | 0230-area.js |
| revRestore | 17460 | 7 | — | 0230-area.js |
| revOpen | 17468 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17487 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17488 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17490 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17495 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17507 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17510 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17523 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17538 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17587 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17594 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17601 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17612 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17635 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17656 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17670 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17680 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17684 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17739 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17741 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17887 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17914 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18005 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18151 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18183 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18196 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18212 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18213 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18215 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18227 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18240 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18247 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18251 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18262 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18468 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18485 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18651 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18669 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18672 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18696 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18716 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18723 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18748 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18761 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18827 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18940 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18975 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18988 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19018 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19040 | 1 | — | 0260-volume.js |
| shapeTo3d | 19042 | 7 | — | 0260-volume.js |
| buildVolume3d | 19049 | 146 | — | 0260-volume.js |
| volumeAuto | 19197 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19209 | 7 | — | 0260-volume.js |
| drawSphere | 19218 | 26 | — | 0260-volume.js |
| clearVolume | 19245 | 8 | — | 0260-volume.js |
| setVolumeShade | 19255 | 15 | — | 0260-volume.js |
| solidNow | 19278 | 7 | — | 0260-volume.js |
| showSolidValues | 19285 | 17 | — | 0260-volume.js |
| solidRefresh | 19303 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19308 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19315 | 30 | — | 0260-volume.js |
| volumeSetup | 19346 | 10 | — | 0260-volume.js |
| realRegion | 19366 | 10 | — | 0260-volume.js |
| findRealRegion | 19376 | 58 | — | 0260-volume.js |
| signChanges | 19435 | 9 | — | 0260-volume.js |
| polar | 19444 | 1 | — | 0260-volume.js |
| regionExpr | 19447 | 6 | — | 0260-volume.js |
| regionNumeric | 19455 | 10 | — | 0260-volume.js |
| regionDigits | 19466 | 1 | — | 0260-volume.js |
| regionExact | 19472 | 1 | — | 0260-volume.js |
| regionIntegral | 19475 | 8 | — | 0260-volume.js |
| aboutValue | 19484 | 1 | — | 0260-volume.js |
| computeVolume | 19487 | 32 | — | 0260-volume.js |
| encOffer | 19522 | 9 | — | 0260-volume.js |
| computeSurface | 19533 | 71 | — | 0260-volume.js |
| encD | 19627 | 1 | — | 0260-volume.js |
| encGrid | 19629 | 5 | — | 0260-volume.js |
| encParts | 19635 | 22 | — | 0260-volume.js |
| encEdge | 19659 | 14 | — | 0260-volume.js |
| nearSimples | 19674 | 12 | — | 0260-volume.js |
| nearSimple | 19686 | 1 | — | 0260-volume.js |
| shiftSq | 19688 | 1 | — | 0260-volume.js |
| encValues | 19690 | 1 | — | 0260-volume.js |
| encRound | 19692 | 39 | — | 0260-volume.js |
| encRect | 19733 | 33 | — | 0260-volume.js |
| encSum | 19768 | 28 | — | 0260-volume.js |
| encNumeric | 19798 | 6 | — | 0260-volume.js |
| encText | 19805 | 12 | — | 0260-volume.js |
| encExpr | 19819 | 13 | — | 0260-volume.js |
| encIntegral | 19834 | 20 | — | 0260-volume.js |
| encRegion | 19857 | 34 | — | 0260-volume.js |
| computeEnclosed | 19892 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19982 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19983 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19996 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20008 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20029 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20031 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20131 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20204 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20221 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20221 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20223 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20231 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20246 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20254 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20260 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20295 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20305 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20317 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20401 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20407 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20416 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20495 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20497 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20506 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20531 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20562 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20628 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20648 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20661 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20672 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20673 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20679 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20737 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20738 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20738 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20739 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20740 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20741 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20742 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20779 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20793 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20794 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20800 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20824 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20833 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20868 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20875 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20878 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20885 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20903 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20910 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20938 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20944 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20945 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21135 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21148 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21198 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21206 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21222 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21256 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21274 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21275 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21282 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21288 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21300 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21305 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21320 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21339 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21360 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21410 | 10 | — | 0290-3d-plot-1.js |
| labText | 21421 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21424 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21425 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21436 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21451 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21456 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21475 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21490 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21519 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21521 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21523 | 1 | — | 0290-3d-plot-1.js |
| digits | 21525 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21535 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21539 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21546 | 29 | — | 0290-3d-plot-1.js |
| digText | 21576 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21585 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21587 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21589 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21593 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21605 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21685 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21694 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21710 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21717 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21890 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21917 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21946 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21967 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21979 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21992 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22005 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22063 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22066 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22095 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22173 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22204 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22245 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22290 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22297 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22303 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22312 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22317 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22323 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22324 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22325 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22329 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22330 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22331 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22339 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22391 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22415 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22472 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22502 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22535 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22559 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22566 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22625 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22632 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22843 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22862 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22905 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22908 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22909 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22911 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22915 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22921 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23036 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23085 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23105 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23240 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23253 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23310 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23431 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23596 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23639 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23840 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23861 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23863 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23874 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23893 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23924 | 1 | — | 0310-3d-plot-3.js |
| pp | 23926 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23929 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23936 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23946 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23953 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23991 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24031 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24039 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24046 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24076 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24078 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24085 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24102 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24116 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24191 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24306 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24376 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24405 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24458 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24483 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24542 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24554 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24806 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24810 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25597 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25610 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25631 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25662 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25882 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25883 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25885 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25894 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25895 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25897 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25900 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25901 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25907 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25918 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25919 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25932 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25965 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25979 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25999 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26022 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26046 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26066 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26083 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26088 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26094 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26108 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26109 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26126 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26152 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26166 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26190 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26203 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26230 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26774 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26780 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26784 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26785 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26786 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26792 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26811 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26869 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26873 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26879 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26887 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26900 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27105 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27162 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27165 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27168 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27169 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27170 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27196 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27203 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27215 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27224 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27244 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27267 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27273 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27277 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27296 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27334 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27378 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27412 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27414 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27415 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27421 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27423 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27435 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27448 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27460 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27471 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27490 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27503 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27525 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27532 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27544 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27549 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27594 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27622 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27637 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27685 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27933 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27958 | 14 | — | 0380-user-definitions.js |
| noteNames | 27973 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27992 | 8 | — | 0380-user-definitions.js |
| noArgument | 28001 | 1 | — | 0380-user-definitions.js |
| savedForm | 28003 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28008 | 30 | — | 0380-user-definitions.js |
| renameDef | 28042 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28053 | 5 | — | 0380-user-definitions.js |
| defsNow | 28091 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28097 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28113 | 1 | — | 0380-user-definitions.js |
| openDefs | 28114 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28269 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28277 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28296 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28324 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28334 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28335 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28344 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28355 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28365 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28409 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28430 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28442 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28455 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28468 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28469 | 28 | — | 0400-history-search-selection.js |
| selKey | 28502 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28503 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28527 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28552 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28560 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28589 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28596 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28610 | 15 | — | 0400-history-search-selection.js |
| selMore | 28625 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28698 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28703 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28715 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28716 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28732 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28741 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28771 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28785 | 7 | — | 0410-memory-keys.js |
| showMemory | 28792 | 11 | — | 0410-memory-keys.js |
| memOp | 28809 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28829 | 1 | — | 0410-memory-keys.js |
| memRecall | 28838 | 3 | — | 0410-memory-keys.js |
| memAdd | 28843 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28913 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28927 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28944 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28949 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28966 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28976 | 5 | — | 0420-what-is-new.js |
| CARDS | 28983 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28991 | 5 | — | 0420-what-is-new.js |
| closeNews | 28998 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28999 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29043 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29066 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29067 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29070 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29081 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29083 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29111 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29117 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29125 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29130 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29139 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29189 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29191 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29207 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29217 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29227 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29235 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29237 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29258 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29280 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29298 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29307 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29324 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29327 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29333 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29342 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29352 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29363 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29388 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29392 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29399 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29420 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29421 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29435 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29441 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29447 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29462 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29566 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29573 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29601 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29607 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29616 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29623 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29630 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29636 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29641 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29646 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29647 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29648 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29657 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29662 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29673 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29680 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29704 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29707 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29724 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29755 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29765 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29770 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29773 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29776 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29780 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29791 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29810 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30032 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30049 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30051 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30059 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30063 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30070 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30079 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30086 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30093 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30116 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30117 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30121 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30133 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30147 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30209 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30242 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30329 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30342 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30379 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30381 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30383 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30386 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30393 | 1 | — | 0440-everyday-calculations.js |
| grown | 30396 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30398 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30477 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30479 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30518 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30527 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30532 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30534 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30541 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30541 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30543 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30545 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30547 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30549 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30562 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30566 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30567 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30571 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30630 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30640 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30650 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30748 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30822 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30871 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30948 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30992 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31002 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31062 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31069 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31071 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31092 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31093 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31098 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31099 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31145 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31160 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31164 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31170 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31176 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31223 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31239 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31241 | 5 | — | 0460-statistics-1.js |
| statNum | 31247 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31262 | 5 | — | 0460-statistics-1.js |
| statVal | 31271 | 4 | — | 0460-statistics-1.js |
| statPlain | 31283 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31294 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31306 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31318 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31331 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31338 | 4 | — | 0460-statistics-1.js |
| statMedian | 31348 | 1 | — | 0460-statistics-1.js |
| statSum | 31352 | 5 | — | 0460-statistics-1.js |
| statOne | 31358 | 17 | — | 0460-statistics-1.js |
| allSame | 31378 | 1 | — | 0460-statistics-1.js |
| statLine | 31381 | 17 | — | 0460-statistics-1.js |
| statR2 | 31400 | 10 | — | 0460-statistics-1.js |
| statModels | 31411 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31528 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31542 | 1 | — | 0460-statistics-1.js |
| notePut | 31543 | 1 | — | 0460-statistics-1.js |
| noteSum | 31544 | 1 | — | 0460-statistics-1.js |
| cellPut | 31547 | 1 | — | 0460-statistics-1.js |
| cellSum | 31548 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31549 | 21 | — | 0460-statistics-1.js |
| slipKey | 31598 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31600 | 155 | — | 0460-statistics-1.js |
| importDecode | 31772 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31790 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31811 | 7 | — | 0460-statistics-1.js |
| importParse | 31819 | 33 | — | 0460-statistics-1.js |
| importFailText | 31852 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31866 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31881 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31957 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31981 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31987 | 2 | — | 0460-statistics-1.js |
| noteWord | 31991 | 1 | — | 0460-statistics-1.js |
| noteUses | 31993 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32007 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32697 | 9 | — | 0470-statistics-2.js |
| DISTS | 32707 | 7 | — | 0470-statistics-2.js |
| distCheck | 32716 | 7 | — | 0470-statistics-2.js |
| distPdf | 32724 | 14 | — | 0470-statistics-2.js |
| distMoments | 32759 | 7 | — | 0470-statistics-2.js |
| distRange | 32766 | 8 | — | 0470-statistics-2.js |
| distExpr | 32780 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32795 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32815 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32858 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32886 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32902 | 8 | — | 0470-statistics-2.js |
| tickNum | 32910 | 1 | — | 0470-statistics-2.js |
| binStep | 32914 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32925 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32927 | 1 | — | 0470-statistics-2.js |
| statsNow | 32933 | 1 | — | 0470-statistics-2.js |
| statsWith | 32940 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32952 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32975 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32989 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33743 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33749 | 5 | — | 0470-statistics-2.js |
| unitKind | 33767 | 1 | — | 0470-statistics-2.js |
| convUnits | 33770 | 1 | — | 0470-statistics-2.js |
| unitShort | 33772 | 1 | — | 0470-statistics-2.js |
| unitName | 33774 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33776 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33777 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33779 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33781 | 4 | — | 0470-statistics-2.js |
| plainText | 33791 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33793 | 6 | — | 0470-statistics-2.js |
| currencySign | 33800 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33807 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33813 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33815 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33818 | 1 | — | 0470-statistics-2.js |
| unitParts | 33820 | 13 | — | 0470-statistics-2.js |
| unitWords | 33834 | 1 | — | 0470-statistics-2.js |
| unitFind | 33836 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33858 | 33 | — | 0470-statistics-2.js |
| openConverter | 33893 | 5 | — | 0470-statistics-2.js |
| convertPane | 33905 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33912 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34374 | 6 | — | 0480-tools-1.js |
| toolTexts | 34385 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34398 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34407 | 4 | — | 0480-tools-1.js |
| toolMoment | 34416 | 1 | — | 0480-tools-1.js |
| toolCopy | 34417 | 1 | — | 0480-tools-1.js |
| toolKeep | 34418 | 1 | — | 0480-tools-1.js |
| toolMemo | 34420 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34421 | 1 | — | 0480-tools-1.js |
| itApi | 34422 | 8 | — | 0480-tools-1.js |
| loadCAD | 34431 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34437 | 4 | — | 0480-tools-1.js |
| cadApi | 34441 | 12 | — | 0480-tools-1.js |
| openCAD | 34453 | 4 | — | 0480-tools-1.js |
| pickCad | 34459 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34484 | 8 | — | 0480-tools-1.js |
| cadArrived | 34492 | 26 | — | 0480-tools-1.js |
| loadAR | 34519 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34522 | 4 | — | 0480-tools-1.js |
| arApi | 34528 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34535 | 3 | — | 0480-tools-1.js |
| loadTech | 34541 | 4 | — | 0480-tools-1.js |
| jsonOf | 34545 | 1 | — | 0480-tools-1.js |
| techApi | 34546 | 23 | — | 0480-tools-1.js |
| openTech | 34569 | 3 | — | 0480-tools-1.js |
| openToolLine | 34573 | 1 | — | 0480-tools-1.js |
| itKindOf | 34578 | 17 | — | 0480-tools-1.js |
| itWork | 34595 | 4 | — | 0480-tools-1.js |
| itPreview | 34600 | 8 | — | 0480-tools-1.js |
| itCommit | 34609 | 13 | — | 0480-tools-1.js |
| updateItBand | 34625 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34641 | 3 | — | 0480-tools-1.js |
| useTool | 34644 | 11 | — | 0480-tools-1.js |
| toolRow | 34655 | 5 | — | 0480-tools-1.js |
| openTools | 34660 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34727 | 2 | — | 0480-tools-1.js |
| PV | 34730 | 23 | — | 0480-tools-1.js |
| PHYS | 34755 | 146 | — | 0480-tools-1.js |
| typedSig | 34903 | 8 | — | 0480-tools-1.js |
| sigRound | 34915 | 17 | — | 0480-tools-1.js |
| unitShow | 34933 | 1 | — | 0480-tools-1.js |
| supNum | 34934 | 1 | — | 0480-tools-1.js |
| unitDim | 34937 | 8 | — | 0480-tools-1.js |
| closedExpr | 34948 | 1 | — | 0480-tools-1.js |
| physValue | 34949 | 16 | — | 0480-tools-1.js |
| physParse | 34966 | 6 | — | 0480-tools-1.js |
| physAsk | 34985 | 1 | — | 0480-tools-1.js |
| physGate | 34987 | 21 | — | 0480-tools-1.js |
| physSolve | 35008 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35060 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35257 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35258 | 1 | — | 0480-tools-1.js |
| prRng | 35261 | 5 | — | 0480-tools-1.js |
| prGcd | 35266 | 1 | — | 0480-tools-1.js |
| prQ | 35267 | 1 | — | 0480-tools-1.js |
| prQtext | 35268 | 1 | — | 0480-tools-1.js |
| prPoly | 35271 | 9 | — | 0480-tools-1.js |
| prMake | 35281 | 75 | — | 0480-tools-1.js |
| prSteps | 35357 | 1 | — | 0480-tools-1.js |
| prAsk | 35358 | 6 | — | 0480-tools-1.js |
| prAnswer | 35365 | 8 | — | 0480-tools-1.js |
| prParts | 35374 | 7 | — | 0480-tools-1.js |
| prJudge | 35382 | 23 | — | 0480-tools-1.js |
| prHint | 35406 | 11 | — | 0480-tools-1.js |
| prRedo | 35417 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35418 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35419 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35423 | 2 | — | 0480-tools-1.js |
| prIsIT | 35425 | 1 | — | 0480-tools-1.js |
| prSub | 35426 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35427 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35428 | 76 | — | 0480-tools-1.js |
| prAskIT | 35504 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35530 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35542 | 18 | — | 0480-tools-1.js |
| prHintIT | 35561 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35589 | 32 | — | 0480-tools-1.js |
| itGoName | 35737 | 6 | — | 0490-tools-2.js |
| itGo | 35743 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35748 | 23 | — | 0490-tools-2.js |
| openITIndex | 35771 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35785 | 13 | — | 0490-tools-2.js |
| prPrint | 35798 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35808 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35918 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36002 | 1 | — | 0490-tools-2.js |
| cardOf | 36011 | 1 | — | 0490-tools-2.js |
| levelName | 36012 | 1 | — | 0490-tools-2.js |
| openLearn | 36013 | 31 | — | 0490-tools-2.js |
| cardGraph | 36045 | 37 | — | 0490-tools-2.js |
| cardExample | 36086 | 18 | — | 0490-tools-2.js |
| cardSection | 36104 | 1 | — | 0490-tools-2.js |
| symLearned | 36121 | 1 | — | 0490-tools-2.js |
| symDictInto | 36122 | 25 | — | 0490-tools-2.js |
| symExample | 36151 | 7 | — | 0490-tools-2.js |
| symSlider | 36159 | 28 | — | 0490-tools-2.js |
| openSymCard | 36188 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36215 | 33 | — | 0490-tools-2.js |
| openCard | 36249 | 34 | — | 0490-tools-2.js |
| autoArgs | 36284 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36285 | 27 | — | 0490-tools-2.js |
| keyWhere | 36316 | 8 | — | 0490-tools-2.js |
| howShown | 36324 | 1 | — | 0490-tools-2.js |
| howGo | 36325 | 1 | — | 0490-tools-2.js |
| howRow | 36326 | 9 | — | 0490-tools-2.js |
| cardForLine | 36336 | 24 | — | 0490-tools-2.js |
| cardKeys | 36361 | 1 | — | 0490-tools-2.js |
| cardHow | 36366 | 7 | — | 0490-tools-2.js |
| lsE | 36374 | 1 | — | 0490-tools-2.js |
| lsS | 36375 | 1 | — | 0490-tools-2.js |
| ownText | 36377 | 1 | — | 0490-tools-2.js |
| lessonFill | 36388 | 10 | — | 0490-tools-2.js |
| prHow | 36400 | 1 | — | 0490-tools-2.js |
| unitSheet | 36403 | 10 | — | 0490-tools-2.js |
| newestLine | 36416 | 1 | — | 0490-tools-2.js |
| openToolId | 36417 | 1 | — | 0490-tools-2.js |
| open3dTry | 36418 | 7 | — | 0490-tools-2.js |
| needLine | 36425 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36426 | 36 | — | 0490-tools-2.js |
| openAppCard | 36462 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36481 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36486 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36494 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36506 | 8 | — | 0500-lists.js |
| openLists | 36514 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36538 | 2 | — | 0510-result-actions.js |
| copyActs | 36540 | 1 | — | 0510-result-actions.js |
| valueSheet | 36541 | 6 | — | 0510-result-actions.js |
| resultSheet | 36555 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36568 | 7 | — | 0510-result-actions.js |
| keepResult | 36583 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36593 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36769 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36977 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37019 | 1 | — | 0520-settings.js |
| updateChips | 37020 | 12 | — | 0520-settings.js |
| fitBar | 37040 | 6 | — | 0520-settings.js |
| fitEntry | 37065 | 27 | — | 0520-settings.js |
| fieldInSight | 37094 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37104 | 10 | — | 0520-settings.js |
| precisionOther | 37115 | 6 | — | 0520-settings.js |
| cycle | 37121 | 7 | — | 0520-settings.js |
| quickNow | 37132 | 1 | — | 0520-settings.js |
| quickSheet | 37133 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37155 | 6 | — | 0520-settings.js |
| saveSettings | 37166 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37184 | 5 | — | 0530-about.js |
| shareApp | 37190 | 6 | — | 0530-about.js |
| sendFeedback | 37198 | 9 | — | 0530-about.js |
| openAbout | 37207 | 53 | — | 0530-about.js |
| loadLicenses | 37261 | 10 | — | 0530-about.js |
| openLicenses | 37271 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37300 | 1 | — | 0540-pro.js |
| proPrompt | 37306 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37343 | 5 | — | 0540-pro.js |
| openTerms | 37351 | 1 | — | 0540-pro.js |
| cautionLine | 37357 | 4 | — | 0540-pro.js |
| joinSentences | 37362 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37367 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37379 | 1 | — | 0540-pro.js |
| PRO_LINE | 37381 | 24 | — | 0540-pro.js |
| PRO_INFO | 37406 | 32 | — | 0540-pro.js |
| proFeatures | 37442 | 7 | — | 0540-pro.js |
| proIco | 37472 | 6 | — | 0540-pro.js |
| freeFeatures | 37479 | 6 | — | 0540-pro.js |
| openPro | 37485 | 7 | — | 0540-pro.js |
| proStrip | 37496 | 18 | — | 0540-pro.js |
| fillPro | 37514 | 78 | — | 0540-pro.js |
| buyPro | 37592 | 4 | — | 0540-pro.js |
| restorePro | 37596 | 5 | — | 0540-pro.js |
| proChanged | 37602 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37618 | 30 | — | 0550-export.js |
| plainNumber | 37653 | 4 | — | 0550-export.js |
| clearHistImport | 37665 | 4 | histImport | 0550-export.js |
| importHistory | 37669 | 6 | histImport | 0550-export.js |
| csvContext | 37690 | 6 | — | 0550-export.js |
| readContext | 37696 | 13 | — | 0550-export.js |
| mapSnapshot | 37709 | 1 | — | 0550-export.js |
| fitFormOk | 37714 | 1 | — | 0550-export.js |
| histArith | 37715 | 1 | — | 0550-export.js |
| histValueOk | 37716 | 1 | — | 0550-export.js |
| saysExact | 37719 | 1 | — | 0550-export.js |
| keptValueOk | 37720 | 1 | — | 0550-export.js |
| histDec | 37728 | 1 | — | 0550-export.js |
| histKindCell | 37736 | 1 | — | 0550-export.js |
| histValueCell | 37744 | 1 | — | 0550-export.js |
| histSolFits | 37747 | 9 | — | 0550-export.js |
| histValueFits | 37759 | 21 | — | 0550-export.js |
| histToolFromFile | 37784 | 15 | — | 0550-export.js |
| exprForm | 37803 | 1 | — | 0550-export.js |
| histKeyExpr | 37804 | 1 | — | 0550-export.js |
| histFromComma | 37806 | 7 | — | 0550-export.js |
| histFromFile | 37817 | 6 | — | 0550-export.js |
| histExprFromFile | 37826 | 4 | — | 0550-export.js |
| histMinute | 37832 | 1 | — | 0550-export.js |
| histFileSame | 37845 | 23 | — | 0550-export.js |
| histAnswerKey | 37871 | 6 | — | 0550-export.js |
| histSameLine | 37880 | 2 | — | 0550-export.js |
| renumberRead | 37886 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37901 | 6 | — | 0550-export.js |
| parseHistoryFile | 37908 | 98 | — | 0550-export.js |
| histCsvKey | 38031 | 1 | — | 0550-export.js |
| readHistoryFile | 38040 | 85 | histPinned | 0550-export.js |
| historyFileText | 38129 | 1 | — | 0550-export.js |
| exportHistory | 38132 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38156 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38161 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38169 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38179 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38185 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38194 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38212 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38242 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38265 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38277 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38288 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38326 | 7 | — | 0570-back-pause.js |
| resetKeys | 38337 | 5 | — | 0570-back-pause.js |
| resetSheet | 38342 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38367 | 12 | — | 0570-back-pause.js |
| undoReady | 38381 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38385 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38387 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38390 | 7 | — | 0570-back-pause.js |
| resetAll | 38397 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38427 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38436 | 23 | — | 0570-back-pause.js |
| defsOf | 38459 | 1 | — | 0570-back-pause.js |
| namesGone | 38461 | 10 | — | 0570-back-pause.js |
| putBackLater | 38474 | 7 | — | 0570-back-pause.js |
| lostSheet | 38483 | 10 | — | 0570-back-pause.js |
| resetUndo | 38493 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38554 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38563 | 4 | — | 0570-back-pause.js |
| plainObj | 38567 | 1 | — | 0570-back-pause.js |
| keptInner | 38569 | 1 | — | 0570-back-pause.js |
| nameOk | 38571 | 1 | — | 0570-back-pause.js |
| textOk | 38572 | 1 | — | 0570-back-pause.js |
| defVarOk | 38573 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38574 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38577 | 2 | — | 0570-back-pause.js |
| backupValue | 38580 | 57 | — | 0570-back-pause.js |
| backupCheck | 38640 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38689 | 4 | — | 0570-back-pause.js |
| utf8Size | 38714 | 10 | — | 0570-back-pause.js |
| megabytes | 38724 | 1 | — | 0570-back-pause.js |
| groupedInt | 38725 | 1 | — | 0570-back-pause.js |
| backupOver | 38727 | 35 | — | 0570-back-pause.js |
| backupData | 38763 | 24 | — | 0570-back-pause.js |
| backupExport | 38787 | 31 | — | 0570-back-pause.js |
| backupSaved | 38819 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38833 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38851 | 13 | — | 0570-back-pause.js |
| backupArrived | 38865 | 7 | — | 0570-back-pause.js |
| backupSheet | 38873 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38903 | 1 | — | 0570-back-pause.js |
| defineEach | 38905 | 13 | — | 0570-back-pause.js |
| backupApply | 38918 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38969 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38970 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39003 | 3 | — | 0580-boot.js |
| activeSkin | 39006 | 1 | — | 0580-boot.js |
| skinFace | 39008 | 6 | — | 0580-boot.js |
| openSettingAt | 39015 | 8 | — | 0580-boot.js |
| openThemes | 39024 | 5 | — | 0580-boot.js |
| closeSkinTip | 39034 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39035 | 21 | skinTip | 0580-boot.js |
| tellBars | 39059 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39069 | 7 | — | 0580-boot.js |
| addKeyHint | 39077 | 4 | — | 0580-boot.js |
| syncKeyHints | 39081 | 6 | — | 0580-boot.js |
| fitKeyHints | 39089 | 13 | — | 0580-boot.js |
| applyTheme | 39103 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39134 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39159 | 19 | — | 0580-boot.js |
| chooseLanguage | 39181 | 5 | — | 0580-boot.js |
| langAutoLabel | 39187 | 5 | — | 0580-boot.js |
| langAutoNote | 39192 | 1 | — | 0580-boot.js |
| setLanguage | 39193 | 25 | — | 0580-boot.js |
| laterScript | 39246 | 19 | — | 0580-boot.js |
| holdTaps | 39267 | 18 | — | 0580-boot.js |
| readKatex | 39286 | 19 | — | 0580-boot.js |
| afterStart | 39306 | 1 | — | 0580-boot.js |
| boot | 39307 | 33 | — | 0580-boot.js |
| startEngine | 39342 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39344 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39389 | 7 | — | 0580-boot.js |
