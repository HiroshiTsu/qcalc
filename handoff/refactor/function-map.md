# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,163、ページの関数の一番上の関数 1,663、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23143 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31064 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30095 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24530 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5183 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22887 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25968 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27963 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34620 | 208 | settings | 0520-settings.js |
| buildConverter | 31816 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13701 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16621 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25182 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21973 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9034 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32870 | 187 | tools | 0480-tools-1.js |
| build3d | 19290 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20966 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20057 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16844 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21765 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11408 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29695 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26321 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32621 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16364 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17407 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4656 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16116 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14396 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11576 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1795 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2786 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28197 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10767 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1802 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2291 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2527 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26493 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8157 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2751 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26621 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29968 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1799 | 51 | 2 | keepLine, releaseKept |
| histSel | 1777 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1804 | 7 | 2 | liveCell, liveCellOff |
| page | 2086 | 7 | 2 | setPage, settingsChanged |
| sugData | 12525 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1779 | 5 | 2 | memAdd, memOp |
| backupTip | 36790 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1777 | 4 | 2 | closeNews, showNews |
| fromBand | 1805 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5147 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5147 | 3 | 2 | commit, commitWork |
| skinTip | 36855 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1777 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1804 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1875 | 2 | 2 | autoFold, foldKeys |
| refitT | 808 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 889 | 1 | 2 | openSettings, saveSettings |
| livePending | 1803 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5147 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11959 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12525 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35495 | 1 | 2 | clearHistImport, importHistory |
| S | 857 | 82 | 1 | openSettings |
| NF | 928 | 44 | 1 | applyNumFmt |
| commaMode | 928 | 34 | 1 | applyNumFmt |
| engineReady | 3431 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2335 | 6 | 1 | foldKeys |
| dualKeys | 2291 | 5 | 1 | applyDualKeys |
| histTouching | 1818 | 4 | 1 | histTouchEnd |
| rpnKeys | 2246 | 4 | 1 | buildKeypad |
| digitsSeen | 27401 | 4 | 1 | digitsMark |
| histReveal | 1808 | 3 | 1 | revealHistLine |
| pinch | 1935 | 3 | 1 | bindPinch |
| engineName | 35008 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1803 | 2 | 1 | showPreview |
| progEl | 2463 | 2 | 1 | progBand |
| previewTimer | 3431 | 2 | 1 | exprChanged |
| busyTimer | 5147 | 2 | 1 | commitWork |
| flashTimer | 5470 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 808 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 786 | 1 | — | 0040-settings.js |
| clampText | 787 | 1 | — | 0040-settings.js |
| textFactor | 788 | 1 | — | 0040-settings.js |
| textScale | 789 | 1 | — | 0040-settings.js |
| histScale | 790 | 1 | — | 0040-settings.js |
| wrapMode | 798 | 1 | — | 0040-settings.js |
| wrapChars | 799 | 1 | — | 0040-settings.js |
| applyWrap | 800 | 5 | — | 0040-settings.js |
| applyTextSize | 809 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 825 | 5 | refitT | 0040-settings.js |
| setTextFactor | 832 | 8 | — | 0040-settings.js |
| saveSettings | 890 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 910 | 4 | — | 0050-number-format.js |
| localeFormat | 917 | 11 | — | 0050-number-format.js |
| groupLike | 935 | 14 | — | 0050-number-format.js |
| applyNumFmt | 950 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 982 | 14 | — | 0050-number-format.js |
| isDigit | 996 | 1 | — | 0050-number-format.js |
| ungroupDots | 1002 | 5 | — | 0050-number-format.js |
| unApart | 1010 | 1 | — | 0050-number-format.js |
| toInternal | 1011 | 12 | — | 0050-number-format.js |
| basedPoint | 1024 | 1 | — | 0050-number-format.js |
| toDisplay | 1029 | 1 | — | 0050-number-format.js |
| answerDisplay | 1031 | 1 | — | 0050-number-format.js |
| withSigns | 1032 | 7 | — | 0050-number-format.js |
| displayed | 1039 | 8 | — | 0050-number-format.js |
| mathSource | 1064 | 13 | — | 0050-number-format.js |
| commaMath | 1078 | 17 | — | 0050-number-format.js |
| decSign | 1096 | 1 | — | 0050-number-format.js |
| digitSpaces | 1108 | 25 | — | 0050-number-format.js |
| groupedRun | 1136 | 11 | — | 0050-number-format.js |
| barsProblem | 1150 | 5 | — | 0050-number-format.js |
| formatProblem | 1156 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1204 | 8 | — | 0060-pro.js |
| proOffered | 1212 | 1 | — | 0060-pro.js |
| hasPro | 1213 | 1 | — | 0060-pro.js |
| proGate | 1284 | 6 | — | 0060-pro.js |
| maxPrecision | 1290 | 1 | — | 0060-pro.js |
| try3dLeft | 1300 | 4 | — | 0060-pro.js |
| can3d | 1304 | 1 | — | 0060-pro.js |
| may3d | 1306 | 1 | — | 0060-pro.js |
| open3dOk | 1308 | 6 | — | 0060-pro.js |
| startTry3d | 1314 | 6 | — | 0060-pro.js |
| endTry3d | 1321 | 7 | — | 0060-pro.js |
| showTry3d | 1328 | 1 | — | 0060-pro.js |
| trycadLeft | 1333 | 1 | — | 0060-pro.js |
| trycadMark | 1337 | 1 | — | 0060-pro.js |
| trycadWasOn | 1338 | 1 | — | 0060-pro.js |
| cadOk | 1339 | 12 | — | 0060-pro.js |
| endTrycad | 1351 | 6 | — | 0060-pro.js |
| left3d | 1359 | 6 | — | 0060-pro.js |
| reviewApi | 1389 | 4 | — | 0060-pro.js |
| reviewRec | 1393 | 1 | — | 0060-pro.js |
| installTime | 1401 | 6 | — | 0060-pro.js |
| reviewWhy | 1408 | 22 | — | 0060-pro.js |
| reviewMoment | 1431 | 6 | — | 0060-pro.js |
| askReview | 1437 | 6 | — | 0060-pro.js |
| reviewNote | 1443 | 1 | — | 0060-pro.js |
| noteUse | 1449 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1454 | 9 | — | 0060-pro.js |
| reviewDone | 1464 | 7 | — | 0060-pro.js |
| decimalsOnly | 1478 | 1 | — | 0060-pro.js |
| optsFor | 1479 | 4 | — | 0060-pro.js |
| addNotes | 1486 | 4 | — | 0060-pro.js |
| exactBeside | 1493 | 4 | — | 0060-pro.js |
| plainerForms | 1497 | 17 | — | 0060-pro.js |
| engineOpts | 1514 | 7 | — | 0060-pro.js |
| timeLimit | 1544 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1562 | 14 | — | 0070-history.js |
| histLineCheck | 1604 | 16 | — | 0070-history.js |
| validAnsNo | 1620 | 1 | — | 0070-history.js |
| histNoOf | 1638 | 1 | — | 0070-history.js |
| numberLines | 1641 | 6 | histNo | 0070-history.js |
| ansSkip | 1656 | 1 | — | 0070-history.js |
| setAnsNos | 1665 | 4 | ansNos | 0070-history.js |
| ansOf | 1671 | 13 | — | 0070-history.js |
| ansFollowHistory | 1686 | 9 | — | 0070-history.js |
| ansOfNow | 1696 | 7 | — | 0070-history.js |
| keepAsAns | 1705 | 15 | — | 0070-history.js |
| ansNowIndex | 1721 | 6 | — | 0070-history.js |
| ansNowAt | 1728 | 6 | — | 0070-history.js |
| toAsk | 1749 | 1 | — | 0070-history.js |
| askUses | 1750 | 16 | — | 0070-history.js |
| saveHistoryNow | 1767 | 1 | — | 0070-history.js |
| trimHistory | 1770 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1829 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1835 | 1 | — | 0080-elements-1.js |
| histUser | 1836 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1837 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1863 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1878 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1889 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1911 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1917 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1936 | 1 | — | 0080-elements-1.js |
| pinchApply | 1939 | 9 | — | 0080-elements-1.js |
| freezeLong | 1952 | 9 | — | 0080-elements-1.js |
| thawLong | 1961 | 1 | — | 0080-elements-1.js |
| bindPinch | 1962 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2072 | 1 | — | 0080-elements-1.js |
| makeKey | 2111 | 45 | — | 0080-elements-1.js |
| bindPress | 2159 | 26 | — | 0080-elements-1.js |
| openVarPop | 2188 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2202 | 1 | — | 0080-elements-1.js |
| symPage | 2206 | 23 | — | 0080-elements-1.js |
| symFields | 2230 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2247 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2293 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2316 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2317 | 12 | — | 0080-elements-1.js |
| foldKeys | 2336 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2352 | 35 | — | 0080-elements-1.js |
| setPage | 2387 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2400 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2413 | 9 | — | 0080-elements-1.js |
| progOn | 2433 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2434 | 4 | — | 0080-elements-1.js |
| progType | 2439 | 7 | — | 0080-elements-1.js |
| progInt | 2447 | 5 | — | 0080-elements-1.js |
| progParts | 2452 | 11 | — | 0080-elements-1.js |
| progBand | 2464 | 10 | progEl | 0080-elements-1.js |
| progSave | 2474 | 1 | — | 0080-elements-1.js |
| rpnClean | 2490 | 10 | — | 0080-elements-1.js |
| rpnItem | 2501 | 8 | — | 0080-elements-1.js |
| rpnLine | 2510 | 1 | — | 0080-elements-1.js |
| rpnFill | 2512 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2519 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2526 | 1 | — | 0080-elements-1.js |
| rpnSave | 2528 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2529 | 1 | — | 0080-elements-1.js |
| rpnKey | 2533 | 7 | — | 0080-elements-1.js |
| rpnArg | 2543 | 14 | — | 0080-elements-1.js |
| rpnWork | 2560 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2570 | 1 | — | 0080-elements-1.js |
| rpnTake | 2571 | 15 | — | 0080-elements-1.js |
| rpnOp | 2586 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2611 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2622 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2633 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2639 | 7 | — | 0080-elements-1.js |
| rpnShown | 2650 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2663 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2694 | 6 | — | 0080-elements-1.js |
| progRefresh | 2701 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2706 | 37 | — | 0080-elements-1.js |
| offerUndo | 2752 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2757 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2775 | 8 | — | 0080-elements-1.js |
| tgt | 2787 | 1 | — | 0080-elements-1.js |
| targetChanged | 2788 | 1 | — | 0080-elements-1.js |
| boxSelected | 2790 | 1 | — | 0080-elements-1.js |
| insert | 2791 | 32 | — | 0080-elements-1.js |
| naturalKey | 2828 | 17 | — | 0080-elements-1.js |
| naturalMove | 2847 | 11 | — | 0080-elements-1.js |
| mlOn | 2865 | 1 | — | 0080-elements-1.js |
| mlSetup | 2876 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2905 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2907 | 1 | — | 0080-elements-1.js |
| mlFromField | 2910 | 12 | — | 0080-elements-1.js |
| mlChanged | 2923 | 12 | — | 0080-elements-1.js |
| mlWords | 2936 | 5 | — | 0080-elements-1.js |
| mlTeX | 2946 | 15 | — | 0080-elements-1.js |
| mlInsert | 2962 | 11 | — | 0080-elements-1.js |
| mlAction | 2974 | 9 | — | 0080-elements-1.js |
| action | 2983 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3073 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3191 | 14 | — | 0080-elements-1.js |
| autosize | 3205 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3227 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3234 | 15 | — | 0080-elements-1.js |
| revealX | 3249 | 15 | — | 0080-elements-1.js |
| focusExpr | 3264 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3282 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3324 | 1 | — | 0086-key-modes.js |
| kmParen | 3326 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3332 | 5 | — | 0086-key-modes.js |
| kmBuild | 3337 | 11 | — | 0086-key-modes.js |
| kmTitle | 3348 | 1 | — | 0086-key-modes.js |
| kmChoose | 3349 | 5 | — | 0086-key-modes.js |
| kmSet | 3354 | 4 | — | 0086-key-modes.js |
| kmSync | 3359 | 22 | — | 0086-key-modes.js |
| kmLeave | 3382 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3386 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3404 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3415 | 6 | — | 0090-elements-2.js |
| normalizeField | 3421 | 7 | — | 0090-elements-2.js |
| noteField | 3438 | 9 | — | 0090-elements-2.js |
| stepField | 3447 | 13 | — | 0090-elements-2.js |
| syncTyping | 3462 | 1 | — | 0090-elements-2.js |
| exprChanged | 3463 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3484 | 1 | — | 0090-elements-2.js |
| asRead | 3485 | 1 | — | 0090-elements-2.js |
| treeProblem | 3487 | 17 | — | 0090-elements-2.js |
| isOpen | 3505 | 1 | — | 0090-elements-2.js |
| updateMathView | 3509 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3539 | 8 | — | 0090-elements-2.js |
| mathMarks | 3550 | 9 | — | 0090-elements-2.js |
| naturalSource | 3562 | 8 | — | 0090-elements-2.js |
| revealAt | 3570 | 10 | — | 0090-elements-2.js |
| revealIn | 3581 | 5 | — | 0090-elements-2.js |
| inputNotes | 3618 | 75 | — | 0090-elements-2.js |
| withNotes | 3695 | 10 | — | 0090-elements-2.js |
| previewFor | 3707 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3732 | 9 | — | 0090-elements-2.js |
| previewRefs | 3744 | 9 | — | 0090-elements-2.js |
| runPreview | 3753 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3790 | 16 | — | 0090-elements-2.js |
| shownText | 3807 | 6 | — | 0090-elements-2.js |
| displayResult | 3813 | 6 | — | 0090-elements-2.js |
| copyResultText | 3821 | 5 | — | 0090-elements-2.js |
| latexOf | 3829 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3863 | 20 | — | 0090-elements-2.js |
| ungroupText | 3885 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3891 | 4 | — | 0090-elements-2.js |
| resultText | 3895 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3906 | 40 | — | 0090-elements-2.js |
| supText | 3959 | 1 | — | 0090-elements-2.js |
| topApprox | 3961 | 13 | — | 0090-elements-2.js |
| resultLines | 3975 | 7 | — | 0090-elements-2.js |
| hasUnits | 3983 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3989 | 7 | — | 0090-elements-2.js |
| numberNodes | 3999 | 41 | — | 0090-elements-2.js |
| plainInto | 4041 | 14 | — | 0090-elements-2.js |
| groupText | 4061 | 14 | — | 0090-elements-2.js |
| mathWords | 4079 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4143 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4174 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4211 | 7 | — | 0090-elements-2.js |
| showResult | 4218 | 20 | — | 0090-elements-2.js |
| showReply | 4238 | 1 | — | 0090-elements-2.js |
| fitLines | 4241 | 33 | — | 0090-elements-2.js |
| isMathWord | 4277 | 1 | — | 0090-elements-2.js |
| mathResult | 4280 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4420 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4421 | 6 | — | 0090-elements-2.js |
| localMessage | 4427 | 13 | — | 0090-elements-2.js |
| sayable | 4448 | 1 | — | 0090-elements-2.js |
| POLE | 4449 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4450 | 1 | — | 0090-elements-2.js |
| typedCall | 4452 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4456 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4467 | 1 | — | 0100-giac-1.js |
| casKind | 4471 | 4 | — | 0100-giac-1.js |
| lateReply | 4475 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4477 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4488 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4489 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4499 | 7 | — | 0100-giac-1.js |
| casHint | 4507 | 13 | — | 0100-giac-1.js |
| casLoad | 4523 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4527 | 9 | — | 0100-giac-1.js |
| casFailText | 4538 | 1 | — | 0100-giac-1.js |
| casPlain | 4545 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4546 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4551 | 6 | — | 0100-giac-1.js |
| casChecks | 4560 | 1 | — | 0100-giac-1.js |
| casSame | 4561 | 1 | — | 0100-giac-1.js |
| casClose | 4561 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4562 | 1 | — | 0100-giac-1.js |
| casCheck | 4562 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4569 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4599 | 21 | — | 0100-giac-1.js |
| casAngled | 4625 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4631 | 12 | — | 0100-giac-1.js |
| casSigned | 4646 | 9 | — | 0100-giac-1.js |
| casTry | 4656 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4802 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4825 | 64 | — | 0100-giac-1.js |
| whyNone | 4890 | 6 | — | 0100-giac-1.js |
| topArgs | 4897 | 10 | — | 0100-giac-1.js |
| orderNote | 4909 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4912 | 1 | — | 0100-giac-1.js |
| engineForm | 4913 | 1 | — | 0100-giac-1.js |
| exactAgain | 4924 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4935 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4973 | 15 | — | 0100-giac-1.js |
| quantityName | 4988 | 1 | — | 0100-giac-1.js |
| dimText | 4990 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5002 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5007 | 25 | — | 0100-giac-1.js |
| showPreview | 5040 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5052 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5053 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5054 | 36 | — | 0100-giac-1.js |
| inchHint | 5093 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5104 | 1 | — | 0100-giac-1.js |
| symbolNote | 5107 | 21 | — | 0100-giac-1.js |
| inchNote | 5128 | 11 | — | 0100-giac-1.js |
| cutMessage | 5140 | 6 | — | 0100-giac-1.js |
| commit | 5164 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5180 | 3 | — | 0100-giac-1.js |
| commitWork | 5183 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5464 | 1 | — | 0100-giac-1.js |
| keptStale | 5465 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5467 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5471 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5478 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5524 | 19 | — | 0100-giac-1.js |
| releaseKept | 5545 | 31 | kept | 0100-giac-1.js |
| keptCut | 5582 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5633 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5658 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5668 | 16 | — | 0100-giac-1.js |
| definitionMade | 5684 | 24 | — | 0100-giac-1.js |
| setInput | 5708 | 12 | — | 0100-giac-1.js |
| hasAns | 5726 | 1 | — | 0110-giac-2.js |
| ansResolved | 5727 | 14 | — | 0110-giac-2.js |
| ansAgain | 5746 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5770 | 7 | — | 0110-giac-2.js |
| announce | 5802 | 7 | — | 0110-giac-2.js |
| formBoxes | 5835 | 1 | — | 0110-giac-2.js |
| cfRow | 5837 | 1 | — | 0110-giac-2.js |
| cfCol | 5838 | 1 | — | 0110-giac-2.js |
| cfOp | 5839 | 1 | — | 0110-giac-2.js |
| cfBig | 5840 | 1 | — | 0110-giac-2.js |
| cfT | 5841 | 1 | — | 0110-giac-2.js |
| cfLbl | 5842 | 1 | — | 0110-giac-2.js |
| textWidth | 5942 | 1 | — | 0110-giac-2.js |
| cfTeX | 5944 | 1 | — | 0110-giac-2.js |
| renderTeX | 5945 | 4 | — | 0110-giac-2.js |
| scanBox | 5953 | 11 | — | 0110-giac-2.js |
| boxText | 5965 | 5 | — | 0110-giac-2.js |
| asUnknown | 5973 | 5 | — | 0110-giac-2.js |
| formUnknown | 5981 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5983 | 9 | — | 0110-giac-2.js |
| formVar | 5993 | 5 | — | 0110-giac-2.js |
| formValue | 5998 | 10 | — | 0110-giac-2.js |
| eqNames | 6009 | 4 | — | 0110-giac-2.js |
| countEq | 6013 | 1 | — | 0110-giac-2.js |
| formProblems | 6015 | 36 | — | 0110-giac-2.js |
| formMissing | 6052 | 9 | — | 0110-giac-2.js |
| openForm | 6062 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6185 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6247 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6271 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6321 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6325 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6360 | 7 | — | 0110-giac-2.js |
| showCellPos | 6367 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6372 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6401 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6411 | 1 | — | 0110-giac-2.js |
| buildEquations | 6412 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6446 | 2 | — | 0110-giac-2.js |
| removeEquation | 6448 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6459 | 6 | — | 0110-giac-2.js |
| eqSide | 6466 | 5 | — | 0110-giac-2.js |
| solveExpr | 6471 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6485 | 4 | — | 0110-giac-2.js |
| closeForm | 6489 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6501 | 4 | — | 0110-giac-2.js |
| focusBox | 6508 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6517 | 11 | — | 0110-giac-2.js |
| formEnter | 6531 | 17 | — | 0110-giac-2.js |
| formChanged | 6548 | 68 | — | 0110-giac-2.js |
| revealResult | 6620 | 14 | — | 0110-giac-2.js |
| formInsert | 6635 | 17 | — | 0110-giac-2.js |
| formCalculate | 6652 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6685 | 8 | — | 0110-giac-2.js |
| formRestore | 6693 | 8 | — | 0110-giac-2.js |
| formRemember | 6702 | 19 | — | 0110-giac-2.js |
| keepDraft | 6724 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6729 | 5 | — | 0110-giac-2.js |
| formStep | 6735 | 14 | — | 0110-giac-2.js |
| formClear | 6749 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6760 | 23 | — | 0110-giac-2.js |
| matrixCells | 6784 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6794 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6807 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6824 | 11 | — | 0110-giac-2.js |
| pasteValue | 6837 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6845 | 10 | — | 0110-giac-2.js |
| pastedValues | 6856 | 12 | — | 0110-giac-2.js |
| pasteText | 6870 | 6 | — | 0110-giac-2.js |
| clipApi | 6879 | 1 | — | 0110-giac-2.js |
| clipShow | 6882 | 4 | — | 0110-giac-2.js |
| clipLook | 6886 | 8 | — | 0110-giac-2.js |
| clipPaste | 6894 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6907 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6974 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6983 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7012 | 27 | — | 0110-giac-2.js |
| parseBlock | 7039 | 17 | — | 0110-giac-2.js |
| formPaste | 7056 | 42 | — | 0110-giac-2.js |
| splitTop | 7100 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7111 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7154 | 9 | — | 0110-giac-2.js |
| hasX | 7169 | 1 | — | 0110-giac-2.js |
| r6 | 7170 | 1 | — | 0110-giac-2.js |
| eqVars | 7171 | 4 | — | 0110-giac-2.js |
| formGraphable | 7175 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7195 | 12 | — | 0110-giac-2.js |
| around | 7207 | 1 | — | 0110-giac-2.js |
| pairText | 7208 | 1 | — | 0110-giac-2.js |
| formGraph | 7209 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7293 | 11 | — | 0120-giac-3.js |
| plotSystem | 7305 | 15 | — | 0120-giac-3.js |
| matrixRows | 7331 | 15 | — | 0120-giac-3.js |
| graphRoute | 7346 | 39 | — | 0120-giac-3.js |
| graphOf | 7385 | 23 | — | 0120-giac-3.js |
| graphLabel | 7409 | 2 | — | 0120-giac-3.js |
| plottable | 7416 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7425 | 1 | — | 0120-giac-3.js |
| beforeClose | 7427 | 4 | — | 0120-giac-3.js |
| selectBox | 7433 | 17 | — | 0120-giac-3.js |
| firstPart | 7452 | 1 | — | 0120-giac-3.js |
| referenceParts | 7466 | 1 | — | 0120-giac-3.js |
| referenceText | 7467 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7468 | 1 | — | 0120-giac-3.js |
| lineRefs | 7470 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7471 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7498 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7519 | 22 | — | 0120-giac-3.js |
| putAns | 7545 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7556 | 1 | — | 0120-giac-3.js |
| isOwnName | 7567 | 1 | — | 0120-giac-3.js |
| ansApart | 7568 | 1 | — | 0120-giac-3.js |
| ansFixed | 7569 | 12 | — | 0120-giac-3.js |
| ansNot | 7581 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7595 | 1 | — | 0120-giac-3.js |
| hasConstant | 7626 | 4 | — | 0120-giac-3.js |
| rowValue | 7631 | 9 | — | 0120-giac-3.js |
| insertText | 7643 | 1 | — | 0120-giac-3.js |
| wrapValue | 7644 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7647 | 7 | — | 0120-giac-3.js |
| roundHowText | 7655 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7661 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7667 | 1 | — | 0120-giac-3.js |
| sureZeros | 7672 | 5 | — | 0120-giac-3.js |
| farFrom | 7678 | 8 | — | 0120-giac-3.js |
| halfUlp | 7687 | 1 | — | 0120-giac-3.js |
| keptValue | 7695 | 8 | — | 0120-giac-3.js |
| applyUnc | 7705 | 1 | — | 0120-giac-3.js |
| settlePM | 7710 | 1 | — | 0120-giac-3.js |
| settleUnc | 7715 | 23 | — | 0120-giac-3.js |
| pmRight | 7755 | 1 | — | 0120-giac-3.js |
| lossKind | 7756 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7771 | 1 | — | 0120-giac-3.js |
| lossFound | 7775 | 18 | — | 0120-giac-3.js |
| settleLoss | 7795 | 35 | — | 0120-giac-3.js |
| lossPreview | 7832 | 6 | — | 0120-giac-3.js |
| decParts | 7840 | 1 | — | 0120-giac-3.js |
| sigDigits | 7842 | 1 | — | 0120-giac-3.js |
| roundSig | 7844 | 1 | — | 0120-giac-3.js |
| decAgree | 7846 | 1 | — | 0120-giac-3.js |
| curPrecision | 7848 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7852 | 1 | — | 0120-giac-3.js |
| ansBack | 7868 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7886 | 1 | — | 0120-giac-3.js |
| bigGet | 7892 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7895 | 1 | — | 0120-giac-3.js |
| bigTried | 7896 | 1 | — | 0120-giac-3.js |
| hpGet | 7897 | 1 | — | 0120-giac-3.js |
| selUnc | 7901 | 5 | — | 0120-giac-3.js |
| lineUsable | 7907 | 1 | — | 0120-giac-3.js |
| refApprox | 7909 | 7 | — | 0120-giac-3.js |
| refineRefs | 7920 | 36 | — | 0120-giac-3.js |
| askExact | 7962 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7970 | 10 | — | 0120-giac-3.js |
| knowSure | 7982 | 26 | — | 0120-giac-3.js |
| sureRefs | 8009 | 6 | — | 0120-giac-3.js |
| lineAgain | 8020 | 1 | — | 0120-giac-3.js |
| ungrouped | 8021 | 1 | — | 0120-giac-3.js |
| bigExact | 8022 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8063 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8075 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8081 | 4 | — | 0120-giac-3.js |
| insertResult | 8086 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8124 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8133 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8135 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8141 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8142 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8150 | 1 | — | 0120-giac-3.js |
| renderHistory | 8158 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8197 | 4 | — | 0120-giac-3.js |
| drawOlder | 8201 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8216 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8220 | 12 | — | 0120-giac-3.js |
| historyItem | 8233 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8296 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8322 | 16 | — | 0120-giac-3.js |
| oneItems | 8344 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8345 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8346 | 11 | — | 0120-giac-3.js |
| oneLines | 8357 | 14 | — | 0120-giac-3.js |
| edgeFade | 8373 | 6 | — | 0120-giac-3.js |
| fadeSel | 8383 | 1 | — | 0120-giac-3.js |
| fadesIn | 8384 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8397 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8406 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8436 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8487 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8488 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8496 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8531 | 1 | — | 0120-giac-3.js |
| historyMenu | 8532 | 93 | — | 0120-giac-3.js |
| functionOfX | 8628 | 8 | — | 0120-giac-3.js |
| outerParens | 8637 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8656 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8715 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8725 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8735 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8748 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8752 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8764 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8766 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8779 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8782 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8802 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8808 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8809 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8816 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8846 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8847 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8851 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8869 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8987 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9034 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9223 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9285 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9317 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9338 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10452 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10466 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10469 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10475 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10476 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10493 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10497 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10498 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10510 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10520 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10582 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10622 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10751 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10793 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10800 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10801 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10813 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10814 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10815 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10816 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10822 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10848 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10856 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10922 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10964 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10973 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10982 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10991 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11001 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11015 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11031 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11036 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11048 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11049 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11051 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11054 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11060 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11073 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11074 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11076 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11083 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11101 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11112 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11117 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11131 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11147 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11154 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11162 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11163 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11212 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11214 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11258 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11276 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11284 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11305 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11306 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11319 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11335 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11369 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11383 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11390 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11391 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11403 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11408 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11568 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11578 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11596 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11605 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11626 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11632 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11653 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11659 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11669 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11684 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11716 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11721 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11760 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11790 | 4 | — | 0150-a-line-of-the.js |
| layers | 11794 | 17 | — | 0150-a-line-of-the.js |
| panel | 11813 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11858 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11931 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11939 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11960 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11965 | 14 | — | 0160-examples.js |
| runStarter | 11979 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11989 | 1 | — | 0160-examples.js |
| useExample | 12131 | 5 | — | 0160-examples.js |
| openExamples | 12136 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12170 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12210 | 7 | — | 0170-catalogs.js |
| catName | 12254 | 1 | — | 0170-catalogs.js |
| openCatalog | 12373 | 73 | — | 0170-catalogs.js |
| localName | 12451 | 6 | — | 0170-catalogs.js |
| catalogRow | 12457 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12498 | 11 | — | 0170-catalogs.js |
| useItem | 12509 | 5 | — | 0170-catalogs.js |
| unitText | 12551 | 5 | — | 0170-catalogs.js |
| loadSugData | 12556 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12563 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12591 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12607 | 15 | — | 0170-catalogs.js |
| unitsIn | 12624 | 14 | — | 0170-catalogs.js |
| unitNote | 12638 | 1 | — | 0170-catalogs.js |
| conversionChips | 12673 | 13 | — | 0170-catalogs.js |
| nameChips | 12688 | 40 | — | 0170-catalogs.js |
| unitCategory | 12729 | 4 | — | 0170-catalogs.js |
| showSuggest | 12733 | 11 | — | 0170-catalogs.js |
| applySuggest | 12745 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12766 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12808 | 62 | — | 0170-catalogs.js |
| argContext | 12876 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12894 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12930 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12958 | 1 | — | 0180-plot.js |
| topParts | 12960 | 12 | — | 0180-plot.js |
| topEquals | 12973 | 9 | — | 0180-plot.js |
| polarText | 12983 | 1 | — | 0180-plot.js |
| lineItems | 12985 | 28 | — | 0180-plot.js |
| equal2dKey | 13017 | 1 | — | 0180-plot.js |
| equal2dFor | 13018 | 9 | — | 0180-plot.js |
| plotItems | 13027 | 7 | — | 0180-plot.js |
| itemDefines | 13037 | 1 | — | 0180-plot.js |
| boxKind | 13052 | 1 | — | 0180-plot.js |
| tRange | 13054 | 1 | — | 0180-plot.js |
| sampleCurve | 13056 | 27 | — | 0180-plot.js |
| marchCells | 13085 | 48 | — | 0180-plot.js |
| gridAxis | 13133 | 1 | — | 0180-plot.js |
| computeImplicit | 13135 | 50 | — | 0180-plot.js |
| implicitWindow | 13186 | 8 | — | 0180-plot.js |
| shownExpr | 13197 | 1 | — | 0180-plot.js |
| setItems | 13198 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13238 | 1 | — | 0190-sliders.js |
| sliderLetters | 13240 | 10 | — | 0190-sliders.js |
| withSliders | 13251 | 4 | — | 0190-sliders.js |
| sliderOf | 13258 | 9 | — | 0190-sliders.js |
| sliderSet | 13267 | 5 | — | 0190-sliders.js |
| sliderValues | 13272 | 5 | — | 0190-sliders.js |
| sliderShown | 13277 | 1 | — | 0190-sliders.js |
| sliderBox | 13280 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13408 | 22 | — | 0190-sliders.js |
| sliderGif | 13432 | 39 | — | 0190-sliders.js |
| frameWithBand | 13472 | 12 | — | 0190-sliders.js |
| closedCurve | 13486 | 6 | — | 0190-sliders.js |
| selfCrossings | 13498 | 35 | — | 0190-sliders.js |
| crossesItself | 13533 | 38 | — | 0190-sliders.js |
| overlapShare | 13574 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13610 | 1 | — | 0190-sliders.js |
| curveValue | 13611 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13627 | 23 | — | 0190-sliders.js |
| computeCurves | 13650 | 12 | — | 0190-sliders.js |
| curvesBox | 13663 | 8 | — | 0190-sliders.js |
| drawCurves | 13671 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13691 | 10 | — | 0190-sliders.js |
| openPlot | 13701 | 204 | — | 0190-sliders.js |
| openPlotWith | 13913 | 30 | — | 0190-sliders.js |
| askEngine | 13948 | 4 | — | 0190-sliders.js |
| askNumber | 13957 | 4 | — | 0190-sliders.js |
| askText | 13963 | 1 | — | 0190-sliders.js |
| withoutC | 13967 | 8 | — | 0190-sliders.js |
| applyPending | 13976 | 45 | — | 0190-sliders.js |
| compute | 14021 | 98 | — | 0190-sliders.js |
| autoView | 14119 | 50 | — | 0190-sliders.js |
| ctlRoom | 14170 | 4 | — | 0190-sliders.js |
| withoutRoom | 14175 | 5 | — | 0190-sliders.js |
| gifRoom | 14181 | 5 | — | 0190-sliders.js |
| niceStep | 14186 | 6 | — | 0190-sliders.js |
| fmt | 14193 | 7 | — | 0190-sliders.js |
| gridValues | 14202 | 8 | — | 0190-sliders.js |
| viewOk | 14211 | 4 | — | 0190-sliders.js |
| draw | 14215 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14326 | 27 | — | 0190-sliders.js |
| shortValue | 14355 | 10 | — | 0190-sliders.js |
| zoom | 14365 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14396 | 134 | — | 0190-sliders.js |
| showPoint | 14530 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14556 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14604 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14605 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14610 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14626 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14630 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14631 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14646 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14675 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14685 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14706 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14758 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14763 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14765 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14769 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14780 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14791 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14801 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14827 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14843 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14864 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14871 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14878 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14897 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14915 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14917 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14930 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14957 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14959 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14964 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14977 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14985 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14987 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15007 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15030 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15036 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15043 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15062 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15093 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15105 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15118 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15120 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15125 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15131 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15132 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15134 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15135 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15142 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15153 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15181 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15249 | 62 | — | 0230-area.js |
| syncAreaBox | 15312 | 8 | — | 0230-area.js |
| setAreaOpen | 15322 | 11 | — | 0230-area.js |
| revToggled | 15335 | 11 | — | 0230-area.js |
| revFailed | 15354 | 6 | — | 0230-area.js |
| revLit | 15360 | 1 | — | 0230-area.js |
| revTo3d | 15361 | 25 | — | 0230-area.js |
| revHint | 15388 | 13 | — | 0230-area.js |
| revReady | 15403 | 7 | — | 0230-area.js |
| buildShapes | 15414 | 27 | — | 0230-area.js |
| buildShapes2d | 15441 | 1 | — | 0230-area.js |
| drawShape2d | 15444 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15456 | 23 | — | 0230-area.js |
| areaG | 15479 | 1 | — | 0230-area.js |
| areaTyped | 15483 | 1 | — | 0230-area.js |
| areaPairChanged | 15484 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15556 | 16 | — | 0230-area.js |
| findCrossings | 15576 | 35 | — | 0230-area.js |
| crossingsOver | 15614 | 12 | — | 0230-area.js |
| niceNumber | 15628 | 14 | — | 0230-area.js |
| short | 15642 | 1 | — | 0230-area.js |
| splitRoots | 15644 | 8 | — | 0230-area.js |
| computeArea | 15655 | 11 | — | 0230-area.js |
| areaNotDrawn | 15667 | 10 | — | 0230-area.js |
| areaKey | 15678 | 4 | — | 0230-area.js |
| showAreaMode | 15682 | 7 | — | 0230-area.js |
| setAreaMode | 15689 | 11 | — | 0230-area.js |
| revealArea | 15701 | 9 | — | 0230-area.js |
| computeAreaOnly | 15711 | 75 | — | 0230-area.js |
| seriesY | 15788 | 11 | — | 0230-area.js |
| drawArea | 15799 | 88 | — | 0230-area.js |
| fmtK | 15888 | 5 | — | 0230-area.js |
| revState | 15894 | 4 | — | 0230-area.js |
| revUndoable | 15898 | 12 | — | 0230-area.js |
| revRestore | 15910 | 7 | — | 0230-area.js |
| revOpen | 15918 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15937 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15938 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15940 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15945 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15957 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15960 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15975 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16009 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16016 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16024 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16045 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16055 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16059 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16114 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16116 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16254 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16281 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16364 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16510 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16542 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16555 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16571 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16572 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16574 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16586 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16599 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16606 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16610 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16621 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16827 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16844 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17009 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17027 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17030 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17054 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17074 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17081 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17106 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17119 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17185 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17298 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17333 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17346 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17376 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17398 | 1 | — | 0260-volume.js |
| shapeTo3d | 17400 | 7 | — | 0260-volume.js |
| buildVolume3d | 17407 | 143 | — | 0260-volume.js |
| volumeAuto | 17552 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17564 | 6 | — | 0260-volume.js |
| drawSphere | 17572 | 26 | — | 0260-volume.js |
| clearVolume | 17599 | 8 | — | 0260-volume.js |
| setVolumeShade | 17609 | 15 | — | 0260-volume.js |
| solidNow | 17632 | 7 | — | 0260-volume.js |
| showSolidValues | 17639 | 17 | — | 0260-volume.js |
| solidRefresh | 17657 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17662 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17669 | 30 | — | 0260-volume.js |
| volumeSetup | 17700 | 10 | — | 0260-volume.js |
| realRegion | 17720 | 10 | — | 0260-volume.js |
| findRealRegion | 17730 | 58 | — | 0260-volume.js |
| signChanges | 17789 | 9 | — | 0260-volume.js |
| polar | 17798 | 1 | — | 0260-volume.js |
| regionExpr | 17801 | 6 | — | 0260-volume.js |
| regionNumeric | 17809 | 10 | — | 0260-volume.js |
| regionDigits | 17820 | 1 | — | 0260-volume.js |
| regionExact | 17826 | 1 | — | 0260-volume.js |
| regionIntegral | 17829 | 9 | — | 0260-volume.js |
| aboutValue | 17839 | 1 | — | 0260-volume.js |
| computeVolume | 17842 | 32 | — | 0260-volume.js |
| encOffer | 17877 | 9 | — | 0260-volume.js |
| computeSurface | 17888 | 64 | — | 0260-volume.js |
| encD | 17975 | 1 | — | 0260-volume.js |
| encGrid | 17977 | 5 | — | 0260-volume.js |
| encParts | 17983 | 22 | — | 0260-volume.js |
| encEdge | 18007 | 14 | — | 0260-volume.js |
| nearSimples | 18022 | 12 | — | 0260-volume.js |
| nearSimple | 18034 | 1 | — | 0260-volume.js |
| shiftSq | 18036 | 1 | — | 0260-volume.js |
| encValues | 18038 | 1 | — | 0260-volume.js |
| encRound | 18040 | 39 | — | 0260-volume.js |
| encRect | 18081 | 33 | — | 0260-volume.js |
| encSum | 18116 | 28 | — | 0260-volume.js |
| encNumeric | 18146 | 6 | — | 0260-volume.js |
| encText | 18153 | 12 | — | 0260-volume.js |
| encExpr | 18167 | 13 | — | 0260-volume.js |
| encIntegral | 18182 | 20 | — | 0260-volume.js |
| encRegion | 18205 | 34 | — | 0260-volume.js |
| computeEnclosed | 18240 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18330 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18331 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18344 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18356 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18377 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18379 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18479 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18552 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18569 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18569 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18571 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18578 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18593 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18601 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18607 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18641 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18651 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18663 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18747 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18753 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18762 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18841 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18843 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18852 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18877 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18908 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18974 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18994 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19007 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19018 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19019 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19025 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19083 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19084 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19084 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19085 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19086 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19087 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19088 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19125 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19139 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19140 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19146 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19170 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19179 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19214 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19221 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19224 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19231 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19249 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19253 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19277 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19284 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19289 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19290 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19475 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19488 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19538 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19546 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19562 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19596 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19614 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19615 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19622 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19628 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19640 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19645 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19660 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19679 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19700 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19750 | 10 | — | 0290-3d-plot-1.js |
| labText | 19761 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19764 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19765 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19776 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19791 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19796 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19815 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19830 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19859 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19861 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19863 | 1 | — | 0290-3d-plot-1.js |
| digits | 19865 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19875 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19879 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19886 | 29 | — | 0290-3d-plot-1.js |
| digText | 19916 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19925 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19927 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19929 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19933 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19945 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20025 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20034 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20050 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20057 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20230 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20257 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20286 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20307 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20319 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20332 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20345 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20403 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20406 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20435 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20513 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20544 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20585 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20630 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20637 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20643 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20652 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20657 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20663 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20664 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20665 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20669 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20670 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20671 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20679 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20731 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20755 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20812 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20842 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20873 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20897 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20904 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20959 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20966 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21177 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21196 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21239 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21242 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21243 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21245 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21249 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21255 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21370 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21419 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21439 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21574 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21587 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21644 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21765 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21930 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21973 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22173 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22194 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22196 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22207 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22226 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22257 | 1 | — | 0310-3d-plot-3.js |
| pp | 22259 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22262 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22269 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22279 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22286 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22324 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22364 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22372 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22379 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22409 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22411 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22418 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22435 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22449 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22524 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22639 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22709 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22738 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22791 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22816 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22875 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22887 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23139 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23143 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23926 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23939 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23960 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23991 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24211 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24212 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24214 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24223 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24224 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24226 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24229 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24230 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24236 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24247 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24248 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24261 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24294 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24308 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24328 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24351 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24375 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24396 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24411 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24431 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24457 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24467 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24491 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24504 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24530 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25067 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25073 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25075 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25094 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25152 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25156 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25162 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25170 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25182 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25388 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25391 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25394 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25395 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25396 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25422 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25429 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25441 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25450 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25470 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25493 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25499 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25503 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25522 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25560 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25604 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25638 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25640 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25641 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25647 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25649 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25661 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25674 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25686 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25697 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25716 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25729 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25751 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25758 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25770 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25775 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25820 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25848 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25863 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25900 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25968 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26188 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26213 | 14 | — | 0380-user-definitions.js |
| noteNames | 26228 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26247 | 8 | — | 0380-user-definitions.js |
| noArgument | 26256 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26257 | 27 | — | 0380-user-definitions.js |
| renameDef | 26288 | 9 | — | 0380-user-definitions.js |
| defsNow | 26298 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26304 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26320 | 1 | — | 0380-user-definitions.js |
| openDefs | 26321 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26467 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26475 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26494 | 9 | — | 0390-exchange-rates.js |
| openRates | 26503 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26537 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26547 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26548 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26557 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26568 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26578 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26622 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26643 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26655 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26668 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26681 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26682 | 28 | — | 0400-history-search-selection.js |
| selKey | 26715 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26716 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26740 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26765 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26773 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26802 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26810 | 12 | — | 0400-history-search-selection.js |
| selMore | 26822 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26895 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26900 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26912 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26913 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26929 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26938 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26963 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26988 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27002 | 7 | — | 0410-memory-keys.js |
| showMemory | 27009 | 10 | — | 0410-memory-keys.js |
| memOp | 27025 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27043 | 3 | — | 0410-memory-keys.js |
| memAdd | 27048 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27116 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27130 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27135 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27152 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27162 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27168 | 5 | — | 0420-what-is-new.js |
| closeNews | 27175 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27176 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27232 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27255 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27256 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27259 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27270 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27272 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27301 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27311 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27316 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27325 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27375 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27377 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27393 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27402 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27411 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27429 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27451 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27469 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27478 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27495 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27498 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27504 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27513 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27523 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27534 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27558 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27579 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27580 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27594 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27600 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27606 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27621 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27725 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27732 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27760 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27766 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27775 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27782 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27789 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27791 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27797 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27802 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27807 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27808 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27809 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27818 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27823 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27834 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27841 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27865 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27868 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27885 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27916 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27923 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27926 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27929 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27933 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27944 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27963 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28182 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28200 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28202 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28210 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28213 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28222 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28229 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28236 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28264 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28265 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28269 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28281 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28295 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28357 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28390 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28478 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28491 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28524 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28588 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28590 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28628 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28635 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28637 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28638 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28640 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28640 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28642 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28644 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28647 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28651 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28651 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28653 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28655 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28657 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28659 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28672 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28676 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28677 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28681 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28740 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28750 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28760 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28858 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28932 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28981 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29055 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29095 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29101 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29159 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29166 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29168 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29188 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29189 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29190 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29192 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29195 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29196 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29242 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29257 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29261 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29267 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29273 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29319 | 1 | — | 0450-conversion.js |
| fuelFrom | 29320 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29323 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29342 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29344 | 5 | — | 0460-statistics-1.js |
| statNum | 29350 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29365 | 5 | — | 0460-statistics-1.js |
| statVal | 29374 | 4 | — | 0460-statistics-1.js |
| statPlain | 29386 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29397 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29409 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29421 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29434 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29441 | 4 | — | 0460-statistics-1.js |
| statMedian | 29451 | 1 | — | 0460-statistics-1.js |
| statSum | 29455 | 5 | — | 0460-statistics-1.js |
| statOne | 29461 | 17 | — | 0460-statistics-1.js |
| allSame | 29481 | 1 | — | 0460-statistics-1.js |
| statLine | 29484 | 17 | — | 0460-statistics-1.js |
| statR2 | 29503 | 10 | — | 0460-statistics-1.js |
| statModels | 29514 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29631 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29644 | 21 | — | 0460-statistics-1.js |
| slipKey | 29693 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29695 | 155 | — | 0460-statistics-1.js |
| importDecode | 29865 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29882 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29903 | 7 | — | 0460-statistics-1.js |
| importParse | 29911 | 33 | — | 0460-statistics-1.js |
| importFailText | 29944 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29955 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29970 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30045 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30069 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30075 | 2 | — | 0460-statistics-1.js |
| noteWord | 30079 | 1 | — | 0460-statistics-1.js |
| noteUses | 30081 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30095 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30769 | 9 | — | 0460-statistics-1.js |
| DISTS | 30779 | 7 | — | 0460-statistics-1.js |
| distCheck | 30788 | 7 | — | 0460-statistics-1.js |
| distPdf | 30796 | 14 | — | 0460-statistics-1.js |
| distMoments | 30831 | 7 | — | 0470-statistics-2.js |
| distRange | 30838 | 8 | — | 0470-statistics-2.js |
| distExpr | 30852 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30869 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30912 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30940 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30956 | 8 | — | 0470-statistics-2.js |
| tickNum | 30964 | 1 | — | 0470-statistics-2.js |
| binStep | 30968 | 10 | — | 0470-statistics-2.js |
| statPoly | 30979 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31000 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31002 | 1 | — | 0470-statistics-2.js |
| statsNow | 31008 | 1 | — | 0470-statistics-2.js |
| statsWith | 31015 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31027 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31050 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31064 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31802 | 5 | — | 0470-statistics-2.js |
| convertPane | 31809 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31816 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32228 | 1 | — | 0480-tools-1.js |
| toolMatches | 32229 | 6 | — | 0480-tools-1.js |
| toolTexts | 32240 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32253 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32262 | 4 | — | 0480-tools-1.js |
| toolMoment | 32271 | 1 | — | 0480-tools-1.js |
| toolCopy | 32272 | 1 | — | 0480-tools-1.js |
| toolKeep | 32273 | 1 | — | 0480-tools-1.js |
| toolMemo | 32275 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32276 | 1 | — | 0480-tools-1.js |
| itApi | 32277 | 8 | — | 0480-tools-1.js |
| loadCAD | 32286 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32292 | 4 | — | 0480-tools-1.js |
| cadApi | 32296 | 12 | — | 0480-tools-1.js |
| openCAD | 32308 | 4 | — | 0480-tools-1.js |
| pickCad | 32314 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32339 | 8 | — | 0480-tools-1.js |
| cadArrived | 32347 | 26 | — | 0480-tools-1.js |
| loadAR | 32374 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32377 | 4 | — | 0480-tools-1.js |
| arApi | 32383 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32390 | 3 | — | 0480-tools-1.js |
| loadTech | 32396 | 4 | — | 0480-tools-1.js |
| jsonOf | 32400 | 1 | — | 0480-tools-1.js |
| techApi | 32401 | 23 | — | 0480-tools-1.js |
| openTech | 32424 | 3 | — | 0480-tools-1.js |
| addToolLine | 32429 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32444 | 1 | — | 0480-tools-1.js |
| itKindOf | 32449 | 15 | — | 0480-tools-1.js |
| itWork | 32464 | 4 | — | 0480-tools-1.js |
| itPreview | 32469 | 8 | — | 0480-tools-1.js |
| itCommit | 32478 | 11 | — | 0480-tools-1.js |
| updateItBand | 32492 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32508 | 3 | — | 0480-tools-1.js |
| useTool | 32511 | 11 | — | 0480-tools-1.js |
| toolRow | 32522 | 5 | — | 0480-tools-1.js |
| openTools | 32527 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32593 | 2 | — | 0480-tools-1.js |
| PV | 32596 | 23 | — | 0480-tools-1.js |
| PHYS | 32621 | 144 | — | 0480-tools-1.js |
| sigDigits | 32766 | 8 | — | 0480-tools-1.js |
| sigRound | 32776 | 13 | — | 0480-tools-1.js |
| unitShow | 32790 | 1 | — | 0480-tools-1.js |
| supNum | 32791 | 1 | — | 0480-tools-1.js |
| unitDim | 32794 | 8 | — | 0480-tools-1.js |
| closedExpr | 32805 | 1 | — | 0480-tools-1.js |
| physValue | 32806 | 15 | — | 0480-tools-1.js |
| physParse | 32822 | 6 | — | 0480-tools-1.js |
| physSolve | 32829 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32870 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33065 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33066 | 1 | — | 0480-tools-1.js |
| prRng | 33069 | 5 | — | 0480-tools-1.js |
| prGcd | 33074 | 1 | — | 0480-tools-1.js |
| prQ | 33075 | 1 | — | 0480-tools-1.js |
| prQtext | 33076 | 1 | — | 0480-tools-1.js |
| prPoly | 33079 | 9 | — | 0480-tools-1.js |
| prMake | 33089 | 75 | — | 0480-tools-1.js |
| prSteps | 33165 | 1 | — | 0480-tools-1.js |
| prAsk | 33166 | 6 | — | 0480-tools-1.js |
| prAnswer | 33173 | 8 | — | 0480-tools-1.js |
| prParts | 33182 | 7 | — | 0480-tools-1.js |
| prJudge | 33190 | 23 | — | 0480-tools-1.js |
| prHint | 33214 | 11 | — | 0480-tools-1.js |
| prRedo | 33225 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33226 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33227 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33231 | 2 | — | 0480-tools-1.js |
| prIsIT | 33233 | 1 | — | 0480-tools-1.js |
| prSub | 33234 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33235 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33236 | 76 | — | 0480-tools-1.js |
| prAskIT | 33312 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33338 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33350 | 18 | — | 0480-tools-1.js |
| prHintIT | 33369 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33397 | 32 | — | 0480-tools-1.js |
| itGoName | 33545 | 6 | — | 0490-tools-2.js |
| itGo | 33551 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33556 | 23 | — | 0490-tools-2.js |
| openITIndex | 33579 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33593 | 13 | — | 0490-tools-2.js |
| prPrint | 33606 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33616 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33726 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33810 | 1 | — | 0490-tools-2.js |
| cardOf | 33819 | 1 | — | 0490-tools-2.js |
| levelName | 33820 | 1 | — | 0490-tools-2.js |
| openLearn | 33821 | 30 | — | 0490-tools-2.js |
| cardGraph | 33852 | 34 | — | 0490-tools-2.js |
| cardExample | 33890 | 18 | — | 0490-tools-2.js |
| cardSection | 33908 | 1 | — | 0490-tools-2.js |
| symLearned | 33925 | 1 | — | 0490-tools-2.js |
| symDictInto | 33926 | 26 | — | 0490-tools-2.js |
| symExample | 33956 | 7 | — | 0490-tools-2.js |
| symSlider | 33964 | 25 | — | 0490-tools-2.js |
| openSymCard | 33990 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34017 | 33 | — | 0490-tools-2.js |
| openCard | 34051 | 34 | — | 0490-tools-2.js |
| autoArgs | 34086 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34096 | 27 | — | 0490-tools-2.js |
| keyWhere | 34127 | 8 | — | 0490-tools-2.js |
| howShown | 34135 | 1 | — | 0490-tools-2.js |
| howGo | 34136 | 1 | — | 0490-tools-2.js |
| howRow | 34137 | 9 | — | 0490-tools-2.js |
| cardForLine | 34147 | 24 | — | 0490-tools-2.js |
| cardKeys | 34172 | 1 | — | 0490-tools-2.js |
| cardHow | 34177 | 7 | — | 0490-tools-2.js |
| lsE | 34185 | 1 | — | 0490-tools-2.js |
| lsS | 34186 | 1 | — | 0490-tools-2.js |
| ownText | 34188 | 1 | — | 0490-tools-2.js |
| lessonFill | 34199 | 10 | — | 0490-tools-2.js |
| prHow | 34211 | 1 | — | 0490-tools-2.js |
| unitSheet | 34214 | 10 | — | 0490-tools-2.js |
| newestLine | 34227 | 1 | — | 0490-tools-2.js |
| openToolId | 34228 | 1 | — | 0490-tools-2.js |
| open3dTry | 34229 | 7 | — | 0490-tools-2.js |
| needLine | 34236 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34237 | 36 | — | 0490-tools-2.js |
| openAppCard | 34273 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34292 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34297 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34305 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34317 | 8 | — | 0500-lists.js |
| openLists | 34325 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34335 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34402 | 2 | — | 0510-result-actions.js |
| copyActs | 34404 | 1 | — | 0510-result-actions.js |
| valueSheet | 34405 | 6 | — | 0510-result-actions.js |
| resultSheet | 34419 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34432 | 7 | — | 0510-result-actions.js |
| keepResult | 34446 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34620 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34828 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34868 | 1 | — | 0520-settings.js |
| updateChips | 34869 | 14 | — | 0520-settings.js |
| fitBar | 34891 | 6 | — | 0520-settings.js |
| fitEntry | 34911 | 12 | — | 0520-settings.js |
| fieldInSight | 34924 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34934 | 10 | — | 0520-settings.js |
| precisionOther | 34945 | 6 | — | 0520-settings.js |
| precisionSheet | 34951 | 8 | — | 0520-settings.js |
| cycle | 34959 | 7 | — | 0520-settings.js |
| quickNow | 34973 | 1 | — | 0520-settings.js |
| quickSheet | 34974 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 34996 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35018 | 5 | — | 0530-about.js |
| shareApp | 35024 | 6 | — | 0530-about.js |
| sendFeedback | 35032 | 9 | — | 0530-about.js |
| openAbout | 35041 | 51 | — | 0530-about.js |
| loadLicenses | 35093 | 10 | — | 0530-about.js |
| openLicenses | 35103 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35133 | 1 | — | 0540-pro.js |
| proPrompt | 35139 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35176 | 5 | — | 0540-pro.js |
| openTerms | 35184 | 1 | — | 0540-pro.js |
| cautionLine | 35190 | 4 | — | 0540-pro.js |
| joinSentences | 35195 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35200 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35212 | 1 | — | 0540-pro.js |
| PRO_LINE | 35214 | 24 | — | 0540-pro.js |
| PRO_INFO | 35239 | 32 | — | 0540-pro.js |
| proFeatures | 35275 | 7 | — | 0540-pro.js |
| proIco | 35305 | 6 | — | 0540-pro.js |
| freeFeatures | 35312 | 6 | — | 0540-pro.js |
| openPro | 35318 | 7 | — | 0540-pro.js |
| proStrip | 35329 | 18 | — | 0540-pro.js |
| fillPro | 35347 | 78 | — | 0540-pro.js |
| buyPro | 35425 | 4 | — | 0540-pro.js |
| restorePro | 35429 | 5 | — | 0540-pro.js |
| proChanged | 35435 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35451 | 30 | — | 0550-export.js |
| plainNumber | 35486 | 4 | — | 0550-export.js |
| clearHistImport | 35498 | 4 | histImport | 0550-export.js |
| importHistory | 35502 | 6 | histImport | 0550-export.js |
| csvContext | 35523 | 6 | — | 0550-export.js |
| readContext | 35529 | 13 | — | 0550-export.js |
| mapSnapshot | 35542 | 1 | — | 0550-export.js |
| fitFormOk | 35547 | 1 | — | 0550-export.js |
| histArith | 35548 | 1 | — | 0550-export.js |
| histValueOk | 35549 | 1 | — | 0550-export.js |
| saysExact | 35552 | 1 | — | 0550-export.js |
| keptValueOk | 35553 | 1 | — | 0550-export.js |
| histDec | 35561 | 1 | — | 0550-export.js |
| histKindCell | 35569 | 1 | — | 0550-export.js |
| histValueCell | 35577 | 1 | — | 0550-export.js |
| histSolFits | 35580 | 9 | — | 0550-export.js |
| histValueFits | 35592 | 21 | — | 0550-export.js |
| histToolFromFile | 35617 | 15 | — | 0550-export.js |
| exprForm | 35636 | 1 | — | 0550-export.js |
| histKeyExpr | 35637 | 1 | — | 0550-export.js |
| histFromComma | 35639 | 7 | — | 0550-export.js |
| histFromFile | 35650 | 6 | — | 0550-export.js |
| histExprFromFile | 35659 | 4 | — | 0550-export.js |
| histMinute | 35665 | 1 | — | 0550-export.js |
| histFileSame | 35678 | 23 | — | 0550-export.js |
| histAnswerKey | 35704 | 6 | — | 0550-export.js |
| histSameLine | 35713 | 2 | — | 0550-export.js |
| renumberRead | 35719 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35734 | 6 | — | 0550-export.js |
| parseHistoryFile | 35741 | 94 | — | 0550-export.js |
| histCsvKey | 35860 | 1 | — | 0550-export.js |
| readHistoryFile | 35869 | 85 | histPinned | 0550-export.js |
| historyFileText | 35958 | 1 | — | 0550-export.js |
| exportHistory | 35961 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35992 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35997 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36005 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36015 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36021 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36030 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36048 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36078 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36101 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36108 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36143 | 7 | — | 0570-back-pause.js |
| resetKeys | 36154 | 5 | — | 0570-back-pause.js |
| resetSheet | 36159 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36184 | 12 | — | 0570-back-pause.js |
| undoReady | 36198 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36202 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36204 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36207 | 7 | — | 0570-back-pause.js |
| resetAll | 36214 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36244 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36253 | 23 | — | 0570-back-pause.js |
| defsOf | 36276 | 1 | — | 0570-back-pause.js |
| namesGone | 36278 | 10 | — | 0570-back-pause.js |
| putBackLater | 36291 | 7 | — | 0570-back-pause.js |
| lostSheet | 36300 | 10 | — | 0570-back-pause.js |
| resetUndo | 36310 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36371 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36380 | 4 | — | 0570-back-pause.js |
| plainObj | 36384 | 1 | — | 0570-back-pause.js |
| keptInner | 36386 | 1 | — | 0570-back-pause.js |
| nameOk | 36388 | 1 | — | 0570-back-pause.js |
| textOk | 36389 | 1 | — | 0570-back-pause.js |
| defVarOk | 36390 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36391 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36394 | 2 | — | 0570-back-pause.js |
| backupValue | 36397 | 57 | — | 0570-back-pause.js |
| backupCheck | 36457 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36506 | 4 | — | 0570-back-pause.js |
| utf8Size | 36531 | 10 | — | 0570-back-pause.js |
| megabytes | 36541 | 1 | — | 0570-back-pause.js |
| groupedInt | 36542 | 1 | — | 0570-back-pause.js |
| backupOver | 36544 | 35 | — | 0570-back-pause.js |
| backupData | 36580 | 24 | — | 0570-back-pause.js |
| backupExport | 36604 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36641 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36655 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36673 | 13 | — | 0570-back-pause.js |
| backupArrived | 36687 | 7 | — | 0570-back-pause.js |
| backupSheet | 36695 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36725 | 1 | — | 0570-back-pause.js |
| defineEach | 36727 | 13 | — | 0570-back-pause.js |
| backupApply | 36740 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36791 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36792 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36825 | 3 | — | 0580-boot.js |
| activeSkin | 36828 | 1 | — | 0580-boot.js |
| skinFace | 36830 | 6 | — | 0580-boot.js |
| openSettingAt | 36837 | 8 | — | 0580-boot.js |
| openThemes | 36846 | 5 | — | 0580-boot.js |
| closeSkinTip | 36856 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36857 | 21 | skinTip | 0580-boot.js |
| tellBars | 36881 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36891 | 7 | — | 0580-boot.js |
| addKeyHint | 36899 | 4 | — | 0580-boot.js |
| syncKeyHints | 36903 | 6 | — | 0580-boot.js |
| fitKeyHints | 36911 | 13 | — | 0580-boot.js |
| applyTheme | 36925 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36956 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36980 | 20 | — | 0580-boot.js |
| chooseLanguage | 37003 | 5 | — | 0580-boot.js |
| langAutoLabel | 37009 | 5 | — | 0580-boot.js |
| langAutoNote | 37014 | 1 | — | 0580-boot.js |
| setLanguage | 37015 | 25 | — | 0580-boot.js |
| boot | 37064 | 29 | — | 0580-boot.js |
| startupMark | 37098 | 8 | — | 0580-boot.js |
| startEngine | 37106 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
