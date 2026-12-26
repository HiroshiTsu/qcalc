# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,794、ページの関数の一番上の関数 1,769、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24437 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32512 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31523 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25853 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5620 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24181 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33404 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27301 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29329 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14520 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36232 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17883 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26511 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23266 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9540 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20572 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34532 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22259 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21344 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18106 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23058 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11961 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31121 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27673 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18670 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34234 | 146 | tools | 0480-tools-1.js |
| revShells | 17362 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17626 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4973 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15224 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12130 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1841 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2836 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29566 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1663 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11282 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1848 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2341 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27854 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8656 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2803 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27967 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31395 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1845 | 57 | 2 | keepLine, releaseKept |
| histSel | 1823 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1850 | 8 | 2 | liveCell, liveCellOff |
| page | 2132 | 7 | 2 | setPage, settingsChanged |
| sugData | 13272 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1825 | 5 | 2 | memAdd, memOp |
| backupTip | 38421 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1823 | 4 | 2 | closeNews, showNews |
| fromBand | 1851 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5549 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5549 | 3 | 2 | commit, commitWork |
| skinTip | 38486 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1823 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1850 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1921 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1849 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5549 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12619 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13272 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37124 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 45 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3549 | 11 | 1 | startEngine |
| ansNos | 1681 | 10 | 1 | setAnsNos |
| PRO | 1226 | 6 | 1 | proChanged |
| keysFolded | 2385 | 6 | 1 | foldKeys |
| rpnKeys | 2296 | 5 | 1 | buildKeypad |
| dualKeys | 2341 | 5 | 1 | applyDualKeys |
| histTouching | 1864 | 4 | 1 | histTouchEnd |
| digitsSeen | 28754 | 4 | 1 | digitsMark |
| histReveal | 1854 | 3 | 1 | revealHistLine |
| pinch | 1981 | 3 | 1 | bindPinch |
| engineName | 36638 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1849 | 2 | 1 | showPreview |
| progEl | 2513 | 2 | 1 | progBand |
| rpnEl | 2713 | 2 | 1 | rpnPaint |
| previewTimer | 3549 | 2 | 1 | exprChanged |
| busyTimer | 5549 | 2 | 1 | commitWork |
| flashTimer | 5914 | 2 | 1 | flashRecorded |
| iRad | 15630 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 582 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 814 | 1 | — | 0040-settings.js |
| clampText | 815 | 1 | — | 0040-settings.js |
| textFactor | 816 | 1 | — | 0040-settings.js |
| textScale | 817 | 1 | — | 0040-settings.js |
| histScale | 818 | 1 | — | 0040-settings.js |
| wrapMode | 826 | 1 | — | 0040-settings.js |
| wrapChars | 827 | 1 | — | 0040-settings.js |
| applyWrap | 828 | 5 | — | 0040-settings.js |
| applyTextSize | 837 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 853 | 5 | refitT | 0040-settings.js |
| setTextFactor | 860 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 931 | 4 | — | 0050-number-format.js |
| localeFormat | 938 | 11 | — | 0050-number-format.js |
| groupLike | 956 | 14 | — | 0050-number-format.js |
| applyNumFmt | 971 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1003 | 14 | — | 0050-number-format.js |
| isDigit | 1017 | 1 | — | 0050-number-format.js |
| ungroupDots | 1023 | 5 | — | 0050-number-format.js |
| unApart | 1031 | 1 | — | 0050-number-format.js |
| toInternal | 1032 | 12 | — | 0050-number-format.js |
| basedPoint | 1045 | 1 | — | 0050-number-format.js |
| toDisplay | 1050 | 1 | — | 0050-number-format.js |
| answerDisplay | 1052 | 1 | — | 0050-number-format.js |
| withSigns | 1053 | 7 | — | 0050-number-format.js |
| displayed | 1060 | 8 | — | 0050-number-format.js |
| mathSource | 1085 | 13 | — | 0050-number-format.js |
| commaMath | 1099 | 17 | — | 0050-number-format.js |
| decSign | 1117 | 1 | — | 0050-number-format.js |
| digitSpaces | 1129 | 27 | — | 0050-number-format.js |
| groupedRun | 1159 | 11 | — | 0050-number-format.js |
| barsProblem | 1173 | 5 | — | 0050-number-format.js |
| formatProblem | 1179 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1227 | 8 | — | 0060-pro.js |
| proOffered | 1235 | 1 | — | 0060-pro.js |
| hasPro | 1236 | 1 | — | 0060-pro.js |
| proGate | 1307 | 6 | — | 0060-pro.js |
| maxPrecision | 1313 | 1 | — | 0060-pro.js |
| try3dLeft | 1323 | 4 | — | 0060-pro.js |
| can3d | 1327 | 1 | — | 0060-pro.js |
| may3d | 1329 | 1 | — | 0060-pro.js |
| open3dOk | 1331 | 6 | — | 0060-pro.js |
| startTry3d | 1337 | 6 | — | 0060-pro.js |
| endTry3d | 1344 | 7 | — | 0060-pro.js |
| showTry3d | 1351 | 1 | — | 0060-pro.js |
| trycadLeft | 1356 | 1 | — | 0060-pro.js |
| trycadMark | 1360 | 1 | — | 0060-pro.js |
| trycadWasOn | 1361 | 1 | — | 0060-pro.js |
| cadOk | 1362 | 12 | — | 0060-pro.js |
| endTrycad | 1374 | 6 | — | 0060-pro.js |
| left3d | 1382 | 6 | — | 0060-pro.js |
| reviewApi | 1412 | 4 | — | 0060-pro.js |
| reviewRec | 1416 | 1 | — | 0060-pro.js |
| installTime | 1424 | 6 | — | 0060-pro.js |
| reviewWhy | 1431 | 22 | — | 0060-pro.js |
| reviewMoment | 1454 | 6 | — | 0060-pro.js |
| askReview | 1460 | 6 | — | 0060-pro.js |
| reviewNote | 1466 | 1 | — | 0060-pro.js |
| noteUse | 1472 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1477 | 9 | — | 0060-pro.js |
| reviewDone | 1487 | 7 | — | 0060-pro.js |
| decimalsOnly | 1501 | 1 | — | 0060-pro.js |
| optsFor | 1502 | 4 | — | 0060-pro.js |
| addNotes | 1509 | 4 | — | 0060-pro.js |
| exactBeside | 1516 | 4 | — | 0060-pro.js |
| plainerForms | 1520 | 18 | — | 0060-pro.js |
| engineOpts | 1538 | 7 | — | 0060-pro.js |
| timeLimit | 1568 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1586 | 14 | — | 0070-history.js |
| histLineCheck | 1628 | 16 | — | 0070-history.js |
| validAnsNo | 1644 | 1 | — | 0070-history.js |
| histNoOf | 1662 | 1 | — | 0070-history.js |
| numberLines | 1665 | 6 | histNo | 0070-history.js |
| ansSkip | 1680 | 1 | — | 0070-history.js |
| setAnsNos | 1689 | 4 | ansNos | 0070-history.js |
| ansOf | 1695 | 13 | — | 0070-history.js |
| ansFollowHistory | 1710 | 9 | — | 0070-history.js |
| ansOfNow | 1720 | 7 | — | 0070-history.js |
| keepAsAns | 1729 | 15 | — | 0070-history.js |
| ansAgain | 1744 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1767 | 6 | — | 0070-history.js |
| ansNowAt | 1774 | 6 | — | 0070-history.js |
| toAsk | 1795 | 1 | — | 0070-history.js |
| askUses | 1796 | 16 | — | 0070-history.js |
| saveHistoryNow | 1813 | 1 | — | 0070-history.js |
| trimHistory | 1816 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1875 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1881 | 1 | — | 0080-elements-1.js |
| histUser | 1882 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1883 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1909 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1924 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1935 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1957 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1963 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1982 | 1 | — | 0080-elements-1.js |
| pinchApply | 1985 | 9 | — | 0080-elements-1.js |
| freezeLong | 1998 | 9 | — | 0080-elements-1.js |
| thawLong | 2007 | 1 | — | 0080-elements-1.js |
| bindPinch | 2008 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2118 | 1 | — | 0080-elements-1.js |
| makeKey | 2157 | 46 | — | 0080-elements-1.js |
| bindPress | 2206 | 25 | — | 0080-elements-1.js |
| openVarPop | 2234 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2246 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2252 | 1 | — | 0080-elements-1.js |
| symPage | 2256 | 23 | — | 0080-elements-1.js |
| symFields | 2280 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2297 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2343 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2366 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2367 | 12 | — | 0080-elements-1.js |
| foldKeys | 2386 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2402 | 35 | — | 0080-elements-1.js |
| setPage | 2437 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2450 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2463 | 9 | — | 0080-elements-1.js |
| progOn | 2483 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2484 | 4 | — | 0080-elements-1.js |
| progType | 2489 | 7 | — | 0080-elements-1.js |
| progInt | 2497 | 5 | — | 0080-elements-1.js |
| progParts | 2502 | 11 | — | 0080-elements-1.js |
| progBand | 2514 | 10 | progEl | 0080-elements-1.js |
| progSave | 2524 | 1 | — | 0080-elements-1.js |
| rpnClean | 2540 | 10 | — | 0080-elements-1.js |
| rpnItem | 2551 | 8 | — | 0080-elements-1.js |
| rpnLine | 2560 | 1 | — | 0080-elements-1.js |
| rpnFill | 2562 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2569 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2576 | 1 | — | 0080-elements-1.js |
| rpnSave | 2578 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2579 | 1 | — | 0080-elements-1.js |
| rpnKey | 2583 | 7 | — | 0080-elements-1.js |
| rpnArg | 2593 | 14 | — | 0080-elements-1.js |
| rpnWork | 2610 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2620 | 1 | — | 0080-elements-1.js |
| rpnTake | 2621 | 16 | — | 0080-elements-1.js |
| rpnOp | 2637 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2662 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2673 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2684 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2690 | 7 | — | 0080-elements-1.js |
| rpnShown | 2701 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2714 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2743 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2746 | 6 | — | 0080-elements-1.js |
| progRefresh | 2753 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2758 | 37 | — | 0080-elements-1.js |
| offerUndo | 2804 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2809 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2827 | 6 | — | 0080-elements-1.js |
| nfOpts | 2837 | 1 | — | 0080-elements-1.js |
| tgt | 2841 | 1 | — | 0080-elements-1.js |
| boxed | 2841 | 1 | — | 0080-elements-1.js |
| targetChanged | 2844 | 1 | — | 0080-elements-1.js |
| boxSelected | 2846 | 1 | — | 0080-elements-1.js |
| insert | 2849 | 34 | — | 0080-elements-1.js |
| naturalKey | 2888 | 17 | — | 0080-elements-1.js |
| naturalMove | 2907 | 11 | — | 0080-elements-1.js |
| mlOn | 2926 | 1 | — | 0080-elements-1.js |
| mlSetup | 2937 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2968 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2970 | 1 | — | 0080-elements-1.js |
| mlFromField | 2974 | 22 | — | 0080-elements-1.js |
| mlPlain | 2996 | 5 | — | 0080-elements-1.js |
| mlChanged | 3003 | 9 | — | 0080-elements-1.js |
| mlText | 3012 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3013 | 2 | — | 0080-elements-1.js |
| mlWords | 3016 | 5 | — | 0080-elements-1.js |
| mlInsert | 3022 | 14 | — | 0080-elements-1.js |
| mlAction | 3037 | 8 | — | 0080-elements-1.js |
| action | 3045 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3135 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3254 | 14 | — | 0080-elements-1.js |
| autosize | 3268 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3290 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3297 | 15 | — | 0080-elements-1.js |
| revealX | 3312 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3335 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3370 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3371 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3407 | 1 | — | 0086-key-modes.js |
| kmParen | 3409 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3415 | 5 | — | 0086-key-modes.js |
| kmBuild | 3420 | 12 | — | 0086-key-modes.js |
| kmTitle | 3432 | 1 | — | 0086-key-modes.js |
| kmChoose | 3433 | 5 | — | 0086-key-modes.js |
| kmSet | 3438 | 4 | — | 0086-key-modes.js |
| kmSync | 3443 | 22 | — | 0086-key-modes.js |
| kmLeave | 3466 | 1 | — | 0086-key-modes.js |
| focusExpr | 3467 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3481 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3500 | 9 | — | 0090-elements-2.js |
| givenExpr | 3516 | 23 | — | 0090-elements-2.js |
| normalizeField | 3539 | 7 | — | 0090-elements-2.js |
| noteField | 3556 | 9 | — | 0090-elements-2.js |
| stepField | 3565 | 13 | — | 0090-elements-2.js |
| syncTyping | 3580 | 1 | — | 0090-elements-2.js |
| exprChanged | 3581 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3602 | 1 | — | 0090-elements-2.js |
| asRead | 3603 | 1 | — | 0090-elements-2.js |
| treeProblem | 3605 | 23 | — | 0090-elements-2.js |
| isOpen | 3629 | 1 | — | 0090-elements-2.js |
| updateMathView | 3633 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3666 | 9 | — | 0090-elements-2.js |
| mathMarks | 3678 | 9 | — | 0090-elements-2.js |
| naturalSource | 3691 | 8 | — | 0090-elements-2.js |
| revealAt | 3699 | 10 | — | 0090-elements-2.js |
| revealIn | 3710 | 5 | — | 0090-elements-2.js |
| inputNotes | 3760 | 70 | — | 0090-elements-2.js |
| withNotes | 3832 | 10 | — | 0090-elements-2.js |
| previewFor | 3844 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3869 | 9 | — | 0090-elements-2.js |
| previewRefs | 3881 | 9 | — | 0090-elements-2.js |
| runPreview | 3890 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3927 | 16 | — | 0090-elements-2.js |
| resultOf | 3945 | 1 | — | 0090-elements-2.js |
| shownText | 3946 | 6 | — | 0090-elements-2.js |
| displayResult | 3952 | 6 | — | 0090-elements-2.js |
| copyResultText | 3960 | 5 | — | 0090-elements-2.js |
| latexOf | 3968 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4002 | 20 | — | 0090-elements-2.js |
| ungroupText | 4024 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4030 | 4 | — | 0090-elements-2.js |
| resultText | 4034 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4045 | 40 | — | 0090-elements-2.js |
| supText | 4098 | 1 | — | 0090-elements-2.js |
| topApprox | 4100 | 13 | — | 0090-elements-2.js |
| resultLines | 4114 | 7 | — | 0090-elements-2.js |
| hasUnits | 4122 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4128 | 7 | — | 0090-elements-2.js |
| numberNodes | 4138 | 41 | — | 0090-elements-2.js |
| plainInto | 4180 | 14 | — | 0090-elements-2.js |
| groupText | 4200 | 14 | — | 0090-elements-2.js |
| mathWords | 4218 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4282 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4313 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4350 | 7 | — | 0090-elements-2.js |
| showResult | 4357 | 20 | — | 0090-elements-2.js |
| showReply | 4377 | 1 | — | 0090-elements-2.js |
| fitLines | 4380 | 33 | — | 0090-elements-2.js |
| isMathWord | 4416 | 1 | — | 0090-elements-2.js |
| mathResult | 4419 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4630 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4631 | 6 | — | 0090-elements-2.js |
| argName | 4717 | 8 | — | 0090-elements-2.js |
| argNames | 4725 | 1 | — | 0090-elements-2.js |
| kindText | 4726 | 7 | — | 0090-elements-2.js |
| localMessage | 4735 | 16 | — | 0090-elements-2.js |
| sayable | 4759 | 1 | — | 0090-elements-2.js |
| POLE | 4760 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4761 | 1 | — | 0090-elements-2.js |
| typedCall | 4763 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4767 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4778 | 1 | — | 0100-giac-1.js |
| casKind | 4782 | 4 | — | 0100-giac-1.js |
| lateReply | 4786 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4788 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4801 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4802 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4812 | 7 | — | 0100-giac-1.js |
| casHint | 4820 | 13 | — | 0100-giac-1.js |
| casLoad | 4836 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4840 | 9 | — | 0100-giac-1.js |
| casFailText | 4851 | 1 | — | 0100-giac-1.js |
| casPlain | 4858 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4859 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4864 | 6 | — | 0100-giac-1.js |
| casChecks | 4873 | 1 | — | 0100-giac-1.js |
| casSame | 4874 | 1 | — | 0100-giac-1.js |
| casClose | 4874 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4875 | 1 | — | 0100-giac-1.js |
| casCheck | 4875 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4882 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4912 | 21 | — | 0100-giac-1.js |
| casAngled | 4938 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4944 | 16 | — | 0100-giac-1.js |
| casSigned | 4963 | 9 | — | 0100-giac-1.js |
| casTry | 4973 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5121 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5144 | 64 | — | 0100-giac-1.js |
| whyNone | 5209 | 6 | — | 0100-giac-1.js |
| topArgs | 5216 | 10 | — | 0100-giac-1.js |
| orderNote | 5228 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5231 | 1 | — | 0100-giac-1.js |
| engineForm | 5232 | 1 | — | 0100-giac-1.js |
| exactAgain | 5243 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5254 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5292 | 15 | — | 0100-giac-1.js |
| quantityName | 5307 | 1 | — | 0100-giac-1.js |
| dimText | 5309 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5321 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5331 | 11 | — | 0100-giac-1.js |
| targetOf | 5342 | 13 | — | 0100-giac-1.js |
| dimSum | 5356 | 1 | — | 0100-giac-1.js |
| powersOf | 5357 | 1 | — | 0100-giac-1.js |
| sourceOf | 5359 | 12 | — | 0100-giac-1.js |
| showUnitLine | 5402 | 25 | — | 0100-giac-1.js |
| showPreview | 5435 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5447 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5448 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5449 | 36 | — | 0100-giac-1.js |
| inchHint | 5488 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5502 | 1 | — | 0100-giac-1.js |
| symbolNote | 5505 | 21 | — | 0100-giac-1.js |
| inNote | 5527 | 4 | — | 0100-giac-1.js |
| inchNote | 5531 | 10 | — | 0100-giac-1.js |
| cutMessage | 5542 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5564 | 1 | — | 0100-giac-1.js |
| fieldStep | 5565 | 1 | — | 0100-giac-1.js |
| later | 5566 | 1 | — | 0100-giac-1.js |
| waits | 5567 | 1 | — | 0100-giac-1.js |
| commit | 5588 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5607 | 7 | — | 0100-giac-1.js |
| exactCame | 5617 | 3 | — | 0100-giac-1.js |
| commitWork | 5620 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5906 | 1 | — | 0100-giac-1.js |
| keptStale | 5907 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5911 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5915 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5925 | 12 | — | 0100-giac-1.js |
| keepLine | 5937 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5978 | 20 | — | 0100-giac-1.js |
| releaseKept | 6000 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6032 | 1 | — | 0100-giac-1.js |
| keptCut | 6039 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6090 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6115 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6143 | 16 | — | 0100-giac-1.js |
| definitionMade | 6159 | 27 | — | 0100-giac-1.js |
| setInput | 6186 | 12 | — | 0100-giac-1.js |
| hasAns | 6204 | 1 | — | 0110-giac-2.js |
| ansResolved | 6205 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6226 | 7 | — | 0110-giac-2.js |
| announce | 6258 | 7 | — | 0110-giac-2.js |
| formBoxes | 6291 | 1 | — | 0110-giac-2.js |
| cfRow | 6293 | 1 | — | 0110-giac-2.js |
| cfCol | 6294 | 1 | — | 0110-giac-2.js |
| cfOp | 6295 | 1 | — | 0110-giac-2.js |
| cfBig | 6296 | 1 | — | 0110-giac-2.js |
| cfT | 6297 | 1 | — | 0110-giac-2.js |
| cfLbl | 6298 | 1 | — | 0110-giac-2.js |
| textWidth | 6398 | 1 | — | 0110-giac-2.js |
| cfTeX | 6400 | 1 | — | 0110-giac-2.js |
| renderTeX | 6401 | 4 | — | 0110-giac-2.js |
| scanBox | 6409 | 11 | — | 0110-giac-2.js |
| boxText | 6421 | 5 | — | 0110-giac-2.js |
| asUnknown | 6429 | 5 | — | 0110-giac-2.js |
| formUnknown | 6437 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6439 | 9 | — | 0110-giac-2.js |
| formVar | 6449 | 5 | — | 0110-giac-2.js |
| formValue | 6454 | 10 | — | 0110-giac-2.js |
| eqNames | 6465 | 4 | — | 0110-giac-2.js |
| countEq | 6469 | 1 | — | 0110-giac-2.js |
| formProblems | 6471 | 36 | — | 0110-giac-2.js |
| formMissing | 6508 | 9 | — | 0110-giac-2.js |
| openForm | 6518 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6641 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6703 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6727 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6777 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6781 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6816 | 7 | — | 0110-giac-2.js |
| showCellPos | 6823 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6828 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6857 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6867 | 1 | — | 0110-giac-2.js |
| buildEquations | 6868 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6902 | 2 | — | 0110-giac-2.js |
| removeEquation | 6904 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6915 | 6 | — | 0110-giac-2.js |
| eqSide | 6922 | 5 | — | 0110-giac-2.js |
| solveExpr | 6927 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6941 | 4 | — | 0110-giac-2.js |
| closeForm | 6945 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6957 | 4 | — | 0110-giac-2.js |
| focusBox | 6964 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6973 | 11 | — | 0110-giac-2.js |
| formEnter | 6987 | 17 | — | 0110-giac-2.js |
| formChanged | 7004 | 68 | — | 0110-giac-2.js |
| revealResult | 7076 | 14 | — | 0110-giac-2.js |
| formInsert | 7091 | 17 | — | 0110-giac-2.js |
| formCalculate | 7108 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7141 | 8 | — | 0110-giac-2.js |
| formRestore | 7149 | 8 | — | 0110-giac-2.js |
| formRemember | 7158 | 19 | — | 0110-giac-2.js |
| keepDraft | 7180 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7185 | 5 | — | 0110-giac-2.js |
| formStep | 7191 | 14 | — | 0110-giac-2.js |
| formClear | 7205 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7216 | 23 | — | 0110-giac-2.js |
| matrixCells | 7240 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7250 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7263 | 8 | — | 0110-giac-2.js |
| tableIn | 7280 | 18 | — | 0110-giac-2.js |
| splitRow | 7298 | 1 | — | 0110-giac-2.js |
| pasteValue | 7305 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7313 | 10 | — | 0110-giac-2.js |
| pastedValues | 7324 | 7 | — | 0110-giac-2.js |
| pastedCells | 7332 | 8 | — | 0110-giac-2.js |
| pasteText | 7342 | 6 | — | 0110-giac-2.js |
| clipApi | 7351 | 1 | — | 0110-giac-2.js |
| clipShow | 7354 | 4 | — | 0110-giac-2.js |
| clipLook | 7358 | 8 | — | 0110-giac-2.js |
| clipPaste | 7366 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7379 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7448 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7457 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7486 | 27 | — | 0110-giac-2.js |
| parseBlock | 7514 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7528 | 21 | — | 0110-giac-2.js |
| formPaste | 7549 | 28 | — | 0110-giac-2.js |
| splitTop | 7579 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7590 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7633 | 9 | — | 0110-giac-2.js |
| hasX | 7648 | 1 | — | 0110-giac-2.js |
| r6 | 7649 | 1 | — | 0110-giac-2.js |
| eqVars | 7650 | 4 | — | 0110-giac-2.js |
| formGraphable | 7654 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7674 | 12 | — | 0110-giac-2.js |
| around | 7686 | 1 | — | 0110-giac-2.js |
| pairText | 7687 | 1 | — | 0110-giac-2.js |
| formGraph | 7688 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7772 | 11 | — | 0120-giac-3.js |
| plotSystem | 7784 | 15 | — | 0120-giac-3.js |
| matrixRows | 7810 | 15 | — | 0120-giac-3.js |
| graphRoute | 7825 | 39 | — | 0120-giac-3.js |
| graphOf | 7864 | 23 | — | 0120-giac-3.js |
| graphLabel | 7888 | 2 | — | 0120-giac-3.js |
| plottable | 7895 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7904 | 1 | — | 0120-giac-3.js |
| beforeClose | 7906 | 4 | — | 0120-giac-3.js |
| selectBox | 7912 | 17 | — | 0120-giac-3.js |
| firstPart | 7931 | 1 | — | 0120-giac-3.js |
| referenceParts | 7945 | 1 | — | 0120-giac-3.js |
| referenceText | 7946 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7947 | 1 | — | 0120-giac-3.js |
| lineRefs | 7949 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7950 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7977 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7999 | 1 | — | 0120-giac-3.js |
| refsPut | 8001 | 22 | — | 0120-giac-3.js |
| putAns | 8027 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8038 | 1 | — | 0120-giac-3.js |
| isOwnName | 8049 | 1 | — | 0120-giac-3.js |
| ansApart | 8050 | 1 | — | 0120-giac-3.js |
| ansFixed | 8051 | 12 | — | 0120-giac-3.js |
| ansNot | 8063 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8077 | 1 | — | 0120-giac-3.js |
| hasConstant | 8110 | 4 | — | 0120-giac-3.js |
| rowValue | 8115 | 9 | — | 0120-giac-3.js |
| insertText | 8128 | 1 | — | 0120-giac-3.js |
| wrapValue | 8129 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8132 | 7 | — | 0120-giac-3.js |
| roundHowText | 8140 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8146 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8152 | 1 | — | 0120-giac-3.js |
| sureZeros | 8157 | 5 | — | 0120-giac-3.js |
| farFrom | 8163 | 8 | — | 0120-giac-3.js |
| halfUlp | 8172 | 1 | — | 0120-giac-3.js |
| keptValue | 8180 | 10 | — | 0120-giac-3.js |
| applyUnc | 8192 | 1 | — | 0120-giac-3.js |
| settlePM | 8197 | 1 | — | 0120-giac-3.js |
| settleUnc | 8202 | 23 | — | 0120-giac-3.js |
| pmRight | 8242 | 1 | — | 0120-giac-3.js |
| lossKind | 8243 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8258 | 1 | — | 0120-giac-3.js |
| lossFound | 8262 | 18 | — | 0120-giac-3.js |
| settleLoss | 8282 | 35 | — | 0120-giac-3.js |
| lossPreview | 8319 | 6 | — | 0120-giac-3.js |
| decParts | 8327 | 1 | — | 0120-giac-3.js |
| sigDigits | 8329 | 1 | — | 0120-giac-3.js |
| roundSig | 8331 | 1 | — | 0120-giac-3.js |
| decAgree | 8333 | 1 | — | 0120-giac-3.js |
| curPrecision | 8335 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8339 | 1 | — | 0120-giac-3.js |
| ansBack | 8355 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8373 | 1 | — | 0120-giac-3.js |
| bigGet | 8379 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8382 | 1 | — | 0120-giac-3.js |
| bigTried | 8383 | 1 | — | 0120-giac-3.js |
| hpGet | 8384 | 1 | — | 0120-giac-3.js |
| selUnc | 8388 | 5 | — | 0120-giac-3.js |
| lineUsable | 8394 | 1 | — | 0120-giac-3.js |
| refApprox | 8396 | 7 | — | 0120-giac-3.js |
| refineRefs | 8407 | 36 | — | 0120-giac-3.js |
| askExact | 8451 | 6 | — | 0120-giac-3.js |
| askValue | 8457 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8466 | 12 | — | 0120-giac-3.js |
| knowSure | 8480 | 26 | — | 0120-giac-3.js |
| sureRefs | 8507 | 6 | — | 0120-giac-3.js |
| lineAgain | 8518 | 1 | — | 0120-giac-3.js |
| ungrouped | 8519 | 1 | — | 0120-giac-3.js |
| bigExact | 8520 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8561 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8573 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8579 | 4 | — | 0120-giac-3.js |
| insertResult | 8584 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8623 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8632 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8634 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8640 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8641 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8649 | 1 | — | 0120-giac-3.js |
| renderHistory | 8657 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8696 | 4 | — | 0120-giac-3.js |
| drawOlder | 8700 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8715 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8719 | 12 | — | 0120-giac-3.js |
| historyItem | 8732 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8795 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8821 | 16 | — | 0120-giac-3.js |
| oneItems | 8844 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8845 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8846 | 11 | — | 0120-giac-3.js |
| oneLines | 8857 | 14 | — | 0120-giac-3.js |
| edgeFade | 8873 | 6 | — | 0120-giac-3.js |
| fadeSel | 8883 | 1 | — | 0120-giac-3.js |
| fadesIn | 8884 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8897 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8909 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8940 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8992 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8993 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9001 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9036 | 1 | — | 0120-giac-3.js |
| historyMenu | 9037 | 93 | — | 0120-giac-3.js |
| functionOfX | 9133 | 8 | — | 0120-giac-3.js |
| outerParens | 9142 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9161 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9220 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9230 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9240 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9253 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9258 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9270 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9272 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9285 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9288 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9308 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9314 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9315 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9322 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9352 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9353 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9357 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9375 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9493 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9540 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9731 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9793 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9828 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9849 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10963 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10977 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10980 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10986 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10987 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11004 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11008 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11009 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11021 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11031 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11093 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11133 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11266 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11308 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11315 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11316 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11328 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11329 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11330 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11331 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11337 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11363 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11374 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11388 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11456 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11498 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11507 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11516 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11525 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11535 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11551 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11559 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11565 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11581 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11586 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11598 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11599 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11601 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11604 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11610 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11623 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11624 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11626 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11633 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11651 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11662 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11667 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11681 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11697 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11704 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11712 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11713 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11762 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11764 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11811 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11829 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11837 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11858 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11859 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11872 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11888 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11922 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11936 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11943 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11944 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11956 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11961 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12122 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12132 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12150 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12159 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12180 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12186 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12207 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12213 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12223 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12238 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12270 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12275 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12314 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12344 | 4 | — | 0150-a-line-of-the.js |
| layers | 12348 | 17 | — | 0150-a-line-of-the.js |
| panel | 12367 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12412 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12487 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12495 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12512 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12563 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12593 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12620 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12625 | 14 | — | 0160-examples.js |
| runStarter | 12639 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12649 | 1 | — | 0160-examples.js |
| useExample | 12791 | 4 | — | 0160-examples.js |
| openExamples | 12795 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12831 | 8 | — | 0170-catalogs.js |
| readCatalog | 12839 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12893 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12901 | 7 | — | 0170-catalogs.js |
| catName | 12949 | 1 | — | 0170-catalogs.js |
| openCatalog | 13111 | 68 | — | 0170-catalogs.js |
| localName | 13184 | 8 | — | 0170-catalogs.js |
| catalogRow | 13192 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13232 | 6 | — | 0170-catalogs.js |
| argSep | 13240 | 1 | — | 0170-catalogs.js |
| syntaxText | 13241 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13252 | 4 | — | 0170-catalogs.js |
| useItem | 13256 | 5 | — | 0170-catalogs.js |
| unitText | 13299 | 5 | — | 0170-catalogs.js |
| loadSugData | 13304 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13311 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13339 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13355 | 15 | — | 0170-catalogs.js |
| unitsIn | 13372 | 14 | — | 0170-catalogs.js |
| unitNote | 13386 | 1 | — | 0170-catalogs.js |
| conversionChips | 13414 | 13 | — | 0170-catalogs.js |
| nameChips | 13429 | 40 | — | 0170-catalogs.js |
| unitCategory | 13470 | 4 | — | 0170-catalogs.js |
| showSuggest | 13474 | 11 | — | 0170-catalogs.js |
| applySuggest | 13486 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13513 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13555 | 62 | — | 0170-catalogs.js |
| argContext | 13623 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13641 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13678 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13710 | 1 | — | 0180-plot.js |
| topParts | 13712 | 12 | — | 0180-plot.js |
| topEquals | 13725 | 9 | — | 0180-plot.js |
| polarText | 13735 | 1 | — | 0180-plot.js |
| lineItems | 13737 | 28 | — | 0180-plot.js |
| equal2dKey | 13769 | 1 | — | 0180-plot.js |
| equal2dFor | 13770 | 9 | — | 0180-plot.js |
| plotItems | 13779 | 7 | — | 0180-plot.js |
| itemDefines | 13789 | 1 | — | 0180-plot.js |
| boxKind | 13804 | 1 | — | 0180-plot.js |
| tRange | 13806 | 1 | — | 0180-plot.js |
| sampleCurve | 13808 | 28 | — | 0180-plot.js |
| marchCells | 13838 | 48 | — | 0180-plot.js |
| gridAxis | 13886 | 1 | — | 0180-plot.js |
| computeImplicit | 13888 | 50 | — | 0180-plot.js |
| implicitWindow | 13939 | 8 | — | 0180-plot.js |
| shownExpr | 13950 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13962 | 1 | — | 0190-sliders.js |
| fkLetters | 13965 | 4 | — | 0190-sliders.js |
| sliderLetters | 13969 | 10 | — | 0190-sliders.js |
| withSliders | 13980 | 4 | — | 0190-sliders.js |
| sliderOf | 13987 | 9 | — | 0190-sliders.js |
| sliderSet | 13996 | 5 | — | 0190-sliders.js |
| sliderValues | 14001 | 5 | — | 0190-sliders.js |
| sliderShown | 14006 | 1 | — | 0190-sliders.js |
| sliderBox | 14009 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14137 | 22 | — | 0190-sliders.js |
| sliderGif | 14161 | 39 | — | 0190-sliders.js |
| frameWithBand | 14201 | 12 | — | 0190-sliders.js |
| closedCurve | 14215 | 6 | — | 0190-sliders.js |
| selfCrossings | 14227 | 35 | — | 0190-sliders.js |
| crossesItself | 14262 | 40 | — | 0190-sliders.js |
| polarCover | 14311 | 42 | — | 0190-sliders.js |
| overlapShare | 14353 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14393 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14424 | 1 | — | 0190-sliders.js |
| curveValue | 14425 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14446 | 23 | — | 0190-sliders.js |
| computeCurves | 14469 | 12 | — | 0190-sliders.js |
| curvesBox | 14482 | 8 | — | 0190-sliders.js |
| drawCurves | 14490 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14510 | 10 | — | 0190-sliders.js |
| openPlot | 14520 | 213 | — | 0190-sliders.js |
| openPlotWith | 14741 | 30 | — | 0190-sliders.js |
| askEngine | 14776 | 4 | — | 0190-sliders.js |
| askNumber | 14785 | 4 | — | 0190-sliders.js |
| askText | 14791 | 1 | — | 0190-sliders.js |
| withoutC | 14795 | 8 | — | 0190-sliders.js |
| applyPending | 14804 | 45 | — | 0190-sliders.js |
| compute | 14849 | 98 | — | 0190-sliders.js |
| autoView | 14947 | 50 | — | 0190-sliders.js |
| ctlRoom | 14998 | 4 | — | 0190-sliders.js |
| withoutRoom | 15003 | 5 | — | 0190-sliders.js |
| gifRoom | 15009 | 5 | — | 0190-sliders.js |
| niceStep | 15014 | 6 | — | 0190-sliders.js |
| fmt | 15021 | 7 | — | 0190-sliders.js |
| gridValues | 15030 | 8 | — | 0190-sliders.js |
| viewOk | 15039 | 4 | — | 0190-sliders.js |
| draw | 15043 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15154 | 27 | — | 0190-sliders.js |
| shortValue | 15183 | 10 | — | 0190-sliders.js |
| zoom | 15193 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15224 | 134 | — | 0190-sliders.js |
| showPoint | 15358 | 22 | — | 0190-sliders.js |
| setItems | 15381 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15413 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15461 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15462 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15467 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15483 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15487 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15488 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15503 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15532 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15542 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15567 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15633 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15640 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15651 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15662 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15672 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15698 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15716 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15740 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15752 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15761 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15764 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15774 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15794 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15817 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15825 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15827 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15841 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15867 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15869 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15875 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15890 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15898 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15900 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15920 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15943 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15949 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15956 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15978 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16009 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16015 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16025 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16057 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16077 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16079 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16089 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16107 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16115 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16122 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16139 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16151 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16164 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16166 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16171 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16177 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16178 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16180 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16181 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16188 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16198 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16206 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16258 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16263 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16271 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16286 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16318 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16387 | 65 | — | 0230-area.js |
| syncAreaBox | 16453 | 8 | — | 0230-area.js |
| setAreaOpen | 16463 | 11 | — | 0230-area.js |
| revToggled | 16476 | 11 | — | 0230-area.js |
| revFailed | 16495 | 6 | — | 0230-area.js |
| revLit | 16501 | 1 | — | 0230-area.js |
| revTo3d | 16502 | 25 | — | 0230-area.js |
| revHint | 16529 | 13 | — | 0230-area.js |
| revReady | 16544 | 7 | — | 0230-area.js |
| buildShapes | 16555 | 27 | — | 0230-area.js |
| buildShapes2d | 16582 | 1 | — | 0230-area.js |
| drawShape2d | 16585 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16597 | 23 | — | 0230-area.js |
| areaG | 16620 | 1 | — | 0230-area.js |
| areaTyped | 16624 | 1 | — | 0230-area.js |
| areaPairChanged | 16625 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16697 | 16 | — | 0230-area.js |
| findCrossings | 16717 | 44 | — | 0230-area.js |
| crossingsOver | 16764 | 12 | — | 0230-area.js |
| niceNumber | 16778 | 14 | — | 0230-area.js |
| short | 16792 | 1 | — | 0230-area.js |
| splitRoots | 16794 | 8 | — | 0230-area.js |
| computeArea | 16805 | 12 | — | 0230-area.js |
| areaNotDrawn | 16818 | 10 | — | 0230-area.js |
| areaKey | 16829 | 4 | — | 0230-area.js |
| showAreaMode | 16833 | 7 | — | 0230-area.js |
| setAreaMode | 16840 | 11 | — | 0230-area.js |
| revealArea | 16852 | 9 | — | 0230-area.js |
| computeAreaOnly | 16862 | 95 | — | 0230-area.js |
| seriesY | 16959 | 11 | — | 0230-area.js |
| drawArea | 16970 | 88 | — | 0230-area.js |
| fmtK | 17059 | 5 | — | 0230-area.js |
| revState | 17065 | 4 | — | 0230-area.js |
| revUndoable | 17069 | 12 | — | 0230-area.js |
| revRestore | 17081 | 7 | — | 0230-area.js |
| revOpen | 17089 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17108 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17109 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17111 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17116 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17128 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17131 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17144 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17159 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17208 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17215 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17222 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17233 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17256 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17277 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17291 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17301 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17305 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17360 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17362 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17508 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17535 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17626 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17772 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17804 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17817 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17833 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17834 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17836 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17848 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17861 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17868 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17872 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17883 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18089 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18106 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18272 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18290 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18293 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18317 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18337 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18344 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18369 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18382 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18448 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18561 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18596 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18609 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18639 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18661 | 1 | — | 0260-volume.js |
| shapeTo3d | 18663 | 7 | — | 0260-volume.js |
| buildVolume3d | 18670 | 146 | — | 0260-volume.js |
| volumeAuto | 18818 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18830 | 7 | — | 0260-volume.js |
| drawSphere | 18839 | 26 | — | 0260-volume.js |
| clearVolume | 18866 | 8 | — | 0260-volume.js |
| setVolumeShade | 18876 | 15 | — | 0260-volume.js |
| solidNow | 18899 | 7 | — | 0260-volume.js |
| showSolidValues | 18906 | 17 | — | 0260-volume.js |
| solidRefresh | 18924 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18929 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18936 | 30 | — | 0260-volume.js |
| volumeSetup | 18967 | 10 | — | 0260-volume.js |
| realRegion | 18987 | 10 | — | 0260-volume.js |
| findRealRegion | 18997 | 58 | — | 0260-volume.js |
| signChanges | 19056 | 9 | — | 0260-volume.js |
| polar | 19065 | 1 | — | 0260-volume.js |
| regionExpr | 19068 | 6 | — | 0260-volume.js |
| regionNumeric | 19076 | 10 | — | 0260-volume.js |
| regionDigits | 19087 | 1 | — | 0260-volume.js |
| regionExact | 19093 | 1 | — | 0260-volume.js |
| regionIntegral | 19096 | 8 | — | 0260-volume.js |
| aboutValue | 19105 | 1 | — | 0260-volume.js |
| computeVolume | 19108 | 32 | — | 0260-volume.js |
| encOffer | 19143 | 9 | — | 0260-volume.js |
| computeSurface | 19154 | 71 | — | 0260-volume.js |
| encD | 19248 | 1 | — | 0260-volume.js |
| encGrid | 19250 | 5 | — | 0260-volume.js |
| encParts | 19256 | 22 | — | 0260-volume.js |
| encEdge | 19280 | 14 | — | 0260-volume.js |
| nearSimples | 19295 | 12 | — | 0260-volume.js |
| nearSimple | 19307 | 1 | — | 0260-volume.js |
| shiftSq | 19309 | 1 | — | 0260-volume.js |
| encValues | 19311 | 1 | — | 0260-volume.js |
| encRound | 19313 | 39 | — | 0260-volume.js |
| encRect | 19354 | 33 | — | 0260-volume.js |
| encSum | 19389 | 28 | — | 0260-volume.js |
| encNumeric | 19419 | 6 | — | 0260-volume.js |
| encText | 19426 | 12 | — | 0260-volume.js |
| encExpr | 19440 | 13 | — | 0260-volume.js |
| encIntegral | 19455 | 20 | — | 0260-volume.js |
| encRegion | 19478 | 34 | — | 0260-volume.js |
| computeEnclosed | 19513 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19603 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19604 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19617 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19629 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19650 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19652 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19752 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19825 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19842 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19842 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19844 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19852 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19867 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19875 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19881 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19916 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19926 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19938 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20022 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20028 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20037 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20116 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20118 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20127 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20152 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20183 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20249 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20269 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20282 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20293 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20294 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20300 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20358 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20359 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20359 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20360 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20361 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20362 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20363 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20400 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20414 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20415 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20421 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20445 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20454 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20489 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20496 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20499 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20506 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20524 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20531 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20559 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20566 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20571 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20572 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20762 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20775 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20825 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20833 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20849 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20883 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20901 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20902 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20909 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20915 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20927 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20932 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20947 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20966 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20987 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21037 | 10 | — | 0290-3d-plot-1.js |
| labText | 21048 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21051 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21052 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21063 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21078 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21083 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21102 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21117 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21146 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21148 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21150 | 1 | — | 0290-3d-plot-1.js |
| digits | 21152 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21162 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21166 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21173 | 29 | — | 0290-3d-plot-1.js |
| digText | 21203 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21212 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21214 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21216 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21220 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21232 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21312 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21321 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21337 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21344 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21517 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21544 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21573 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21594 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21606 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21619 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21632 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21690 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21693 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21722 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21800 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21831 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21872 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21917 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21924 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21930 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21939 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21944 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21950 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21951 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21952 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21956 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21957 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21958 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21966 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22018 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22042 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22099 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22129 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22162 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22186 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22193 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22252 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22259 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22470 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22489 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22532 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22535 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22536 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22538 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22542 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22548 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22663 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22712 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22732 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22867 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22880 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22937 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23058 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23223 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23266 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23467 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23488 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23490 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23501 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23520 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23551 | 1 | — | 0310-3d-plot-3.js |
| pp | 23553 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23556 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23563 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23573 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23580 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23618 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23658 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23666 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23673 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23703 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23705 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23712 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23729 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23743 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23818 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23933 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24003 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24032 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24085 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24110 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24169 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24181 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24433 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24437 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25224 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25237 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25258 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25289 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25509 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25510 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25512 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25521 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25522 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25524 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25527 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25528 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25534 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25545 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25546 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25559 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25592 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25606 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25626 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25649 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25673 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25693 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25710 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25715 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25721 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25735 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25736 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25753 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25779 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25790 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25814 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25827 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25853 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26396 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26402 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26404 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26423 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26481 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26485 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26491 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26499 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26511 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26716 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26778 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26781 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26784 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26785 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26786 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26812 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26819 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26831 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26840 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26860 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26883 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26889 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26893 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26912 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26950 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26994 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27028 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27030 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27031 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27037 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27039 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27051 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27064 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27076 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27087 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27106 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27119 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27141 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27148 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27160 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27165 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27210 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27238 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27253 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27301 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27524 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27549 | 14 | — | 0380-user-definitions.js |
| noteNames | 27564 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27583 | 8 | — | 0380-user-definitions.js |
| noArgument | 27592 | 1 | — | 0380-user-definitions.js |
| savedForm | 27594 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27599 | 30 | — | 0380-user-definitions.js |
| renameDef | 27633 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27644 | 5 | — | 0380-user-definitions.js |
| defsNow | 27650 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27656 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27672 | 1 | — | 0380-user-definitions.js |
| openDefs | 27673 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27828 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27836 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27855 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27883 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27893 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27894 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27903 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27914 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27924 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27968 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27989 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28001 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28014 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28027 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28028 | 28 | — | 0400-history-search-selection.js |
| selKey | 28061 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28062 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28086 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28111 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28119 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28148 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28156 | 12 | — | 0400-history-search-selection.js |
| selMore | 28168 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28241 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28246 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28258 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28259 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28275 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28284 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28314 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28328 | 7 | — | 0410-memory-keys.js |
| showMemory | 28335 | 10 | — | 0410-memory-keys.js |
| memOp | 28351 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28370 | 1 | — | 0410-memory-keys.js |
| memRecall | 28379 | 3 | — | 0410-memory-keys.js |
| memAdd | 28384 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28454 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28460 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28477 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28482 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28499 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28509 | 5 | — | 0420-what-is-new.js |
| CARDS | 28516 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28524 | 5 | — | 0420-what-is-new.js |
| closeNews | 28531 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28532 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28576 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28599 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28600 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28603 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28614 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28616 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28645 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28655 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28660 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28669 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28719 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28721 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28737 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28746 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28755 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28763 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28765 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28783 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28805 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28823 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28832 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28849 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28852 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28858 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28867 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28877 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28888 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28913 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28917 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28924 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28945 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28946 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28960 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28966 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28972 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28987 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29091 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29098 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29126 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29132 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29141 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29148 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29155 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29157 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29163 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29168 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29173 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29174 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29175 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29184 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29189 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29200 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29207 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29231 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29234 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29251 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29282 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29289 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29292 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29295 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29299 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29310 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29329 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29551 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29569 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29571 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29579 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29583 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29590 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29599 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29606 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29613 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29641 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29642 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29646 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29658 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29672 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29734 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29767 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29854 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29867 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29904 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29906 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29908 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29911 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29918 | 1 | — | 0440-everyday-calculations.js |
| grown | 29921 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29923 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30002 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30004 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30043 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30050 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30052 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30053 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30055 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30055 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30057 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30059 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30062 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30066 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30066 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30068 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30069 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30070 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30072 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30074 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30087 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30091 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30092 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30096 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30155 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30165 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30175 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30273 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30347 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30396 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30473 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30517 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30527 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30587 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30594 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30596 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30616 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30617 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30618 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30620 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30623 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30624 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30670 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30685 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30689 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30695 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30701 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30748 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30764 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30766 | 5 | — | 0460-statistics-1.js |
| statNum | 30772 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30787 | 5 | — | 0460-statistics-1.js |
| statVal | 30796 | 4 | — | 0460-statistics-1.js |
| statPlain | 30808 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30819 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30831 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30843 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30856 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30863 | 4 | — | 0460-statistics-1.js |
| statMedian | 30873 | 1 | — | 0460-statistics-1.js |
| statSum | 30877 | 5 | — | 0460-statistics-1.js |
| statOne | 30883 | 17 | — | 0460-statistics-1.js |
| allSame | 30903 | 1 | — | 0460-statistics-1.js |
| statLine | 30906 | 17 | — | 0460-statistics-1.js |
| statR2 | 30925 | 10 | — | 0460-statistics-1.js |
| statModels | 30936 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31053 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31067 | 1 | — | 0460-statistics-1.js |
| notePut | 31068 | 1 | — | 0460-statistics-1.js |
| noteSum | 31069 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31070 | 21 | — | 0460-statistics-1.js |
| slipKey | 31119 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31121 | 155 | — | 0460-statistics-1.js |
| importDecode | 31291 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31309 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31330 | 7 | — | 0460-statistics-1.js |
| importParse | 31338 | 33 | — | 0460-statistics-1.js |
| importFailText | 31371 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31382 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31397 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31473 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31497 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31503 | 2 | — | 0460-statistics-1.js |
| noteWord | 31507 | 1 | — | 0460-statistics-1.js |
| noteUses | 31509 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31523 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32217 | 9 | — | 0470-statistics-2.js |
| DISTS | 32227 | 7 | — | 0470-statistics-2.js |
| distCheck | 32236 | 7 | — | 0470-statistics-2.js |
| distPdf | 32244 | 14 | — | 0470-statistics-2.js |
| distMoments | 32279 | 7 | — | 0470-statistics-2.js |
| distRange | 32286 | 8 | — | 0470-statistics-2.js |
| distExpr | 32300 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32317 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32360 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32388 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32404 | 8 | — | 0470-statistics-2.js |
| tickNum | 32412 | 1 | — | 0470-statistics-2.js |
| binStep | 32416 | 10 | — | 0470-statistics-2.js |
| statPoly | 32427 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32448 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32450 | 1 | — | 0470-statistics-2.js |
| statsNow | 32456 | 1 | — | 0470-statistics-2.js |
| statsWith | 32463 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32475 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32498 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32512 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33262 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33266 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33267 | 1 | — | 0470-statistics-2.js |
| unitKind | 33278 | 1 | — | 0470-statistics-2.js |
| convUnits | 33281 | 1 | — | 0470-statistics-2.js |
| unitShort | 33283 | 1 | — | 0470-statistics-2.js |
| unitName | 33285 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33287 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33288 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33290 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33292 | 4 | — | 0470-statistics-2.js |
| plainText | 33302 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33304 | 6 | — | 0470-statistics-2.js |
| currencySign | 33311 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33316 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33318 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33321 | 1 | — | 0470-statistics-2.js |
| unitParts | 33323 | 12 | — | 0470-statistics-2.js |
| unitFind | 33336 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33350 | 33 | — | 0470-statistics-2.js |
| openConverter | 33385 | 5 | — | 0470-statistics-2.js |
| convertPane | 33397 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33404 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33857 | 1 | — | 0480-tools-1.js |
| toolMatches | 33858 | 6 | — | 0480-tools-1.js |
| toolTexts | 33869 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33882 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33891 | 4 | — | 0480-tools-1.js |
| toolMoment | 33900 | 1 | — | 0480-tools-1.js |
| toolCopy | 33901 | 1 | — | 0480-tools-1.js |
| toolKeep | 33902 | 1 | — | 0480-tools-1.js |
| toolMemo | 33904 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33905 | 1 | — | 0480-tools-1.js |
| itApi | 33906 | 8 | — | 0480-tools-1.js |
| loadCAD | 33915 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33921 | 4 | — | 0480-tools-1.js |
| cadApi | 33925 | 12 | — | 0480-tools-1.js |
| openCAD | 33937 | 4 | — | 0480-tools-1.js |
| pickCad | 33943 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33968 | 8 | — | 0480-tools-1.js |
| cadArrived | 33976 | 26 | — | 0480-tools-1.js |
| loadAR | 34003 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34006 | 4 | — | 0480-tools-1.js |
| arApi | 34012 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34019 | 3 | — | 0480-tools-1.js |
| loadTech | 34025 | 4 | — | 0480-tools-1.js |
| jsonOf | 34029 | 1 | — | 0480-tools-1.js |
| techApi | 34030 | 23 | — | 0480-tools-1.js |
| openTech | 34053 | 3 | — | 0480-tools-1.js |
| openToolLine | 34057 | 1 | — | 0480-tools-1.js |
| itKindOf | 34062 | 15 | — | 0480-tools-1.js |
| itWork | 34077 | 4 | — | 0480-tools-1.js |
| itPreview | 34082 | 8 | — | 0480-tools-1.js |
| itCommit | 34091 | 11 | — | 0480-tools-1.js |
| updateItBand | 34105 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34121 | 3 | — | 0480-tools-1.js |
| useTool | 34124 | 11 | — | 0480-tools-1.js |
| toolRow | 34135 | 5 | — | 0480-tools-1.js |
| openTools | 34140 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34206 | 2 | — | 0480-tools-1.js |
| PV | 34209 | 23 | — | 0480-tools-1.js |
| PHYS | 34234 | 146 | — | 0480-tools-1.js |
| sigDigits | 34381 | 8 | — | 0480-tools-1.js |
| sigRound | 34391 | 13 | — | 0480-tools-1.js |
| unitShow | 34405 | 1 | — | 0480-tools-1.js |
| supNum | 34406 | 1 | — | 0480-tools-1.js |
| unitDim | 34409 | 8 | — | 0480-tools-1.js |
| closedExpr | 34420 | 1 | — | 0480-tools-1.js |
| physValue | 34421 | 16 | — | 0480-tools-1.js |
| physParse | 34438 | 6 | — | 0480-tools-1.js |
| physAsk | 34457 | 1 | — | 0480-tools-1.js |
| physGate | 34459 | 21 | — | 0480-tools-1.js |
| physSolve | 34480 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34532 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34729 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34730 | 1 | — | 0480-tools-1.js |
| prRng | 34733 | 5 | — | 0480-tools-1.js |
| prGcd | 34738 | 1 | — | 0480-tools-1.js |
| prQ | 34739 | 1 | — | 0480-tools-1.js |
| prQtext | 34740 | 1 | — | 0480-tools-1.js |
| prPoly | 34743 | 9 | — | 0480-tools-1.js |
| prMake | 34753 | 75 | — | 0480-tools-1.js |
| prSteps | 34829 | 1 | — | 0480-tools-1.js |
| prAsk | 34830 | 6 | — | 0480-tools-1.js |
| prAnswer | 34837 | 8 | — | 0480-tools-1.js |
| prParts | 34846 | 7 | — | 0480-tools-1.js |
| prJudge | 34854 | 23 | — | 0480-tools-1.js |
| prHint | 34878 | 11 | — | 0480-tools-1.js |
| prRedo | 34889 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34890 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34891 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34895 | 2 | — | 0480-tools-1.js |
| prIsIT | 34897 | 1 | — | 0480-tools-1.js |
| prSub | 34898 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34899 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34900 | 76 | — | 0480-tools-1.js |
| prAskIT | 34976 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35002 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35014 | 18 | — | 0480-tools-1.js |
| prHintIT | 35033 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35061 | 32 | — | 0480-tools-1.js |
| itGoName | 35209 | 6 | — | 0490-tools-2.js |
| itGo | 35215 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35220 | 23 | — | 0490-tools-2.js |
| openITIndex | 35243 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35257 | 13 | — | 0490-tools-2.js |
| prPrint | 35270 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35280 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35390 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35474 | 1 | — | 0490-tools-2.js |
| cardOf | 35483 | 1 | — | 0490-tools-2.js |
| levelName | 35484 | 1 | — | 0490-tools-2.js |
| openLearn | 35485 | 30 | — | 0490-tools-2.js |
| cardGraph | 35516 | 37 | — | 0490-tools-2.js |
| cardExample | 35557 | 18 | — | 0490-tools-2.js |
| cardSection | 35575 | 1 | — | 0490-tools-2.js |
| symLearned | 35592 | 1 | — | 0490-tools-2.js |
| symDictInto | 35593 | 25 | — | 0490-tools-2.js |
| symExample | 35622 | 7 | — | 0490-tools-2.js |
| symSlider | 35630 | 28 | — | 0490-tools-2.js |
| openSymCard | 35659 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35686 | 33 | — | 0490-tools-2.js |
| openCard | 35720 | 34 | — | 0490-tools-2.js |
| autoArgs | 35755 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35756 | 27 | — | 0490-tools-2.js |
| keyWhere | 35787 | 8 | — | 0490-tools-2.js |
| howShown | 35795 | 1 | — | 0490-tools-2.js |
| howGo | 35796 | 1 | — | 0490-tools-2.js |
| howRow | 35797 | 9 | — | 0490-tools-2.js |
| cardForLine | 35807 | 24 | — | 0490-tools-2.js |
| cardKeys | 35832 | 1 | — | 0490-tools-2.js |
| cardHow | 35837 | 7 | — | 0490-tools-2.js |
| lsE | 35845 | 1 | — | 0490-tools-2.js |
| lsS | 35846 | 1 | — | 0490-tools-2.js |
| ownText | 35848 | 1 | — | 0490-tools-2.js |
| lessonFill | 35859 | 10 | — | 0490-tools-2.js |
| prHow | 35871 | 1 | — | 0490-tools-2.js |
| unitSheet | 35874 | 10 | — | 0490-tools-2.js |
| newestLine | 35887 | 1 | — | 0490-tools-2.js |
| openToolId | 35888 | 1 | — | 0490-tools-2.js |
| open3dTry | 35889 | 7 | — | 0490-tools-2.js |
| needLine | 35896 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35897 | 36 | — | 0490-tools-2.js |
| openAppCard | 35933 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35952 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35957 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35965 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35977 | 8 | — | 0500-lists.js |
| openLists | 35985 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36009 | 2 | — | 0510-result-actions.js |
| copyActs | 36011 | 1 | — | 0510-result-actions.js |
| valueSheet | 36012 | 6 | — | 0510-result-actions.js |
| resultSheet | 36026 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36039 | 7 | — | 0510-result-actions.js |
| keepResult | 36054 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36232 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36440 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36483 | 1 | — | 0520-settings.js |
| updateChips | 36484 | 12 | — | 0520-settings.js |
| fitBar | 36504 | 6 | — | 0520-settings.js |
| fitEntry | 36529 | 27 | — | 0520-settings.js |
| fieldInSight | 36558 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36568 | 10 | — | 0520-settings.js |
| precisionOther | 36579 | 6 | — | 0520-settings.js |
| cycle | 36585 | 7 | — | 0520-settings.js |
| quickNow | 36596 | 1 | — | 0520-settings.js |
| quickSheet | 36597 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36619 | 6 | — | 0520-settings.js |
| saveSettings | 36630 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36648 | 5 | — | 0530-about.js |
| shareApp | 36654 | 6 | — | 0530-about.js |
| sendFeedback | 36662 | 9 | — | 0530-about.js |
| openAbout | 36671 | 51 | — | 0530-about.js |
| loadLicenses | 36723 | 10 | — | 0530-about.js |
| openLicenses | 36733 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36762 | 1 | — | 0540-pro.js |
| proPrompt | 36768 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36805 | 5 | — | 0540-pro.js |
| openTerms | 36813 | 1 | — | 0540-pro.js |
| cautionLine | 36819 | 4 | — | 0540-pro.js |
| joinSentences | 36824 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36829 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36841 | 1 | — | 0540-pro.js |
| PRO_LINE | 36843 | 24 | — | 0540-pro.js |
| PRO_INFO | 36868 | 32 | — | 0540-pro.js |
| proFeatures | 36904 | 7 | — | 0540-pro.js |
| proIco | 36934 | 6 | — | 0540-pro.js |
| freeFeatures | 36941 | 6 | — | 0540-pro.js |
| openPro | 36947 | 7 | — | 0540-pro.js |
| proStrip | 36958 | 18 | — | 0540-pro.js |
| fillPro | 36976 | 78 | — | 0540-pro.js |
| buyPro | 37054 | 4 | — | 0540-pro.js |
| restorePro | 37058 | 5 | — | 0540-pro.js |
| proChanged | 37064 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37080 | 30 | — | 0550-export.js |
| plainNumber | 37115 | 4 | — | 0550-export.js |
| clearHistImport | 37127 | 4 | histImport | 0550-export.js |
| importHistory | 37131 | 6 | histImport | 0550-export.js |
| csvContext | 37152 | 6 | — | 0550-export.js |
| readContext | 37158 | 13 | — | 0550-export.js |
| mapSnapshot | 37171 | 1 | — | 0550-export.js |
| fitFormOk | 37176 | 1 | — | 0550-export.js |
| histArith | 37177 | 1 | — | 0550-export.js |
| histValueOk | 37178 | 1 | — | 0550-export.js |
| saysExact | 37181 | 1 | — | 0550-export.js |
| keptValueOk | 37182 | 1 | — | 0550-export.js |
| histDec | 37190 | 1 | — | 0550-export.js |
| histKindCell | 37198 | 1 | — | 0550-export.js |
| histValueCell | 37206 | 1 | — | 0550-export.js |
| histSolFits | 37209 | 9 | — | 0550-export.js |
| histValueFits | 37221 | 21 | — | 0550-export.js |
| histToolFromFile | 37246 | 15 | — | 0550-export.js |
| exprForm | 37265 | 1 | — | 0550-export.js |
| histKeyExpr | 37266 | 1 | — | 0550-export.js |
| histFromComma | 37268 | 7 | — | 0550-export.js |
| histFromFile | 37279 | 6 | — | 0550-export.js |
| histExprFromFile | 37288 | 4 | — | 0550-export.js |
| histMinute | 37294 | 1 | — | 0550-export.js |
| histFileSame | 37307 | 23 | — | 0550-export.js |
| histAnswerKey | 37333 | 6 | — | 0550-export.js |
| histSameLine | 37342 | 2 | — | 0550-export.js |
| renumberRead | 37348 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37363 | 6 | — | 0550-export.js |
| parseHistoryFile | 37370 | 94 | — | 0550-export.js |
| histCsvKey | 37489 | 1 | — | 0550-export.js |
| readHistoryFile | 37498 | 85 | histPinned | 0550-export.js |
| historyFileText | 37587 | 1 | — | 0550-export.js |
| exportHistory | 37590 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37621 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37626 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37634 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37644 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37650 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37659 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37677 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37707 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37730 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37737 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37774 | 7 | — | 0570-back-pause.js |
| resetKeys | 37785 | 5 | — | 0570-back-pause.js |
| resetSheet | 37790 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37815 | 12 | — | 0570-back-pause.js |
| undoReady | 37829 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37833 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37835 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37838 | 7 | — | 0570-back-pause.js |
| resetAll | 37845 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37875 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37884 | 23 | — | 0570-back-pause.js |
| defsOf | 37907 | 1 | — | 0570-back-pause.js |
| namesGone | 37909 | 10 | — | 0570-back-pause.js |
| putBackLater | 37922 | 7 | — | 0570-back-pause.js |
| lostSheet | 37931 | 10 | — | 0570-back-pause.js |
| resetUndo | 37941 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38002 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38011 | 4 | — | 0570-back-pause.js |
| plainObj | 38015 | 1 | — | 0570-back-pause.js |
| keptInner | 38017 | 1 | — | 0570-back-pause.js |
| nameOk | 38019 | 1 | — | 0570-back-pause.js |
| textOk | 38020 | 1 | — | 0570-back-pause.js |
| defVarOk | 38021 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38022 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38025 | 2 | — | 0570-back-pause.js |
| backupValue | 38028 | 57 | — | 0570-back-pause.js |
| backupCheck | 38088 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38137 | 4 | — | 0570-back-pause.js |
| utf8Size | 38162 | 10 | — | 0570-back-pause.js |
| megabytes | 38172 | 1 | — | 0570-back-pause.js |
| groupedInt | 38173 | 1 | — | 0570-back-pause.js |
| backupOver | 38175 | 35 | — | 0570-back-pause.js |
| backupData | 38211 | 24 | — | 0570-back-pause.js |
| backupExport | 38235 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38272 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38286 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38304 | 13 | — | 0570-back-pause.js |
| backupArrived | 38318 | 7 | — | 0570-back-pause.js |
| backupSheet | 38326 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38356 | 1 | — | 0570-back-pause.js |
| defineEach | 38358 | 13 | — | 0570-back-pause.js |
| backupApply | 38371 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38422 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38423 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38456 | 3 | — | 0580-boot.js |
| activeSkin | 38459 | 1 | — | 0580-boot.js |
| skinFace | 38461 | 6 | — | 0580-boot.js |
| openSettingAt | 38468 | 8 | — | 0580-boot.js |
| openThemes | 38477 | 5 | — | 0580-boot.js |
| closeSkinTip | 38487 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38488 | 21 | skinTip | 0580-boot.js |
| tellBars | 38512 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38522 | 7 | — | 0580-boot.js |
| addKeyHint | 38530 | 4 | — | 0580-boot.js |
| syncKeyHints | 38534 | 6 | — | 0580-boot.js |
| fitKeyHints | 38542 | 13 | — | 0580-boot.js |
| applyTheme | 38556 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38587 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38612 | 19 | — | 0580-boot.js |
| chooseLanguage | 38634 | 5 | — | 0580-boot.js |
| langAutoLabel | 38640 | 5 | — | 0580-boot.js |
| langAutoNote | 38645 | 1 | — | 0580-boot.js |
| setLanguage | 38646 | 25 | — | 0580-boot.js |
| boot | 38695 | 29 | — | 0580-boot.js |
| startupMark | 38729 | 8 | — | 0580-boot.js |
| startEngine | 38737 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
