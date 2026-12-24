# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,717、ページの関数の一番上の関数 1,685、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23710 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31665 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30696 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25102 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5465 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23454 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26540 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32421 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28564 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14246 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35166 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17174 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25754 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22539 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9341 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19847 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33473 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21532 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20617 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17397 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22331 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11751 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30296 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26909 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33222 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16917 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17960 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4923 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16669 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14949 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11919 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28798 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11082 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27090 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8458 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27219 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30569 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12966 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37345 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5414 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5414 | 3 | 2 | commit, commitWork |
| skinTip | 37410 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5414 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12357 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12966 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36048 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3521 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| rpnKeys | 2273 | 4 | 1 | buildKeypad |
| digitsSeen | 28002 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35562 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5414 | 2 | 1 | commitWork |
| flashTimer | 5758 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1028 | 1 | — | 0050-number-format.js |
| answerDisplay | 1030 | 1 | — | 0050-number-format.js |
| withSigns | 1031 | 7 | — | 0050-number-format.js |
| displayed | 1038 | 8 | — | 0050-number-format.js |
| mathSource | 1063 | 13 | — | 0050-number-format.js |
| commaMath | 1077 | 17 | — | 0050-number-format.js |
| decSign | 1095 | 1 | — | 0050-number-format.js |
| digitSpaces | 1107 | 27 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 17 | — | 0060-pro.js |
| engineOpts | 1515 | 7 | — | 0060-pro.js |
| timeLimit | 1545 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1563 | 14 | — | 0070-history.js |
| histLineCheck | 1605 | 16 | — | 0070-history.js |
| validAnsNo | 1621 | 1 | — | 0070-history.js |
| histNoOf | 1639 | 1 | — | 0070-history.js |
| numberLines | 1642 | 6 | histNo | 0070-history.js |
| ansSkip | 1657 | 1 | — | 0070-history.js |
| setAnsNos | 1666 | 4 | ansNos | 0070-history.js |
| ansOf | 1672 | 13 | — | 0070-history.js |
| ansFollowHistory | 1687 | 9 | — | 0070-history.js |
| ansOfNow | 1697 | 7 | — | 0070-history.js |
| keepAsAns | 1706 | 15 | — | 0070-history.js |
| ansAgain | 1721 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1744 | 6 | — | 0070-history.js |
| ansNowAt | 1751 | 6 | — | 0070-history.js |
| toAsk | 1772 | 1 | — | 0070-history.js |
| askUses | 1773 | 16 | — | 0070-history.js |
| saveHistoryNow | 1790 | 1 | — | 0070-history.js |
| trimHistory | 1793 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1852 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1858 | 1 | — | 0080-elements-1.js |
| histUser | 1859 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1860 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1886 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1901 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1912 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1934 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1940 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1959 | 1 | — | 0080-elements-1.js |
| pinchApply | 1962 | 9 | — | 0080-elements-1.js |
| freezeLong | 1975 | 9 | — | 0080-elements-1.js |
| thawLong | 1984 | 1 | — | 0080-elements-1.js |
| bindPinch | 1985 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2095 | 1 | — | 0080-elements-1.js |
| makeKey | 2134 | 46 | — | 0080-elements-1.js |
| bindPress | 2183 | 25 | — | 0080-elements-1.js |
| openVarPop | 2211 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2223 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2229 | 1 | — | 0080-elements-1.js |
| symPage | 2233 | 23 | — | 0080-elements-1.js |
| symFields | 2257 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2274 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2320 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2343 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2344 | 12 | — | 0080-elements-1.js |
| foldKeys | 2363 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2379 | 35 | — | 0080-elements-1.js |
| setPage | 2414 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2427 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2440 | 9 | — | 0080-elements-1.js |
| progOn | 2460 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2461 | 4 | — | 0080-elements-1.js |
| progType | 2466 | 7 | — | 0080-elements-1.js |
| progInt | 2474 | 5 | — | 0080-elements-1.js |
| progParts | 2479 | 11 | — | 0080-elements-1.js |
| progBand | 2491 | 10 | progEl | 0080-elements-1.js |
| progSave | 2501 | 1 | — | 0080-elements-1.js |
| rpnClean | 2517 | 10 | — | 0080-elements-1.js |
| rpnItem | 2528 | 8 | — | 0080-elements-1.js |
| rpnLine | 2537 | 1 | — | 0080-elements-1.js |
| rpnFill | 2539 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2546 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2553 | 1 | — | 0080-elements-1.js |
| rpnSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2556 | 1 | — | 0080-elements-1.js |
| rpnKey | 2560 | 7 | — | 0080-elements-1.js |
| rpnArg | 2570 | 14 | — | 0080-elements-1.js |
| rpnWork | 2587 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2597 | 1 | — | 0080-elements-1.js |
| rpnTake | 2598 | 16 | — | 0080-elements-1.js |
| rpnOp | 2614 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2639 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2650 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2661 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2667 | 7 | — | 0080-elements-1.js |
| rpnShown | 2678 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2691 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2720 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2723 | 6 | — | 0080-elements-1.js |
| progRefresh | 2730 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2735 | 37 | — | 0080-elements-1.js |
| offerUndo | 2781 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2786 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2804 | 8 | — | 0080-elements-1.js |
| nfOpts | 2816 | 1 | — | 0080-elements-1.js |
| tgt | 2820 | 1 | — | 0080-elements-1.js |
| boxed | 2820 | 1 | — | 0080-elements-1.js |
| targetChanged | 2821 | 1 | — | 0080-elements-1.js |
| boxSelected | 2823 | 1 | — | 0080-elements-1.js |
| insert | 2826 | 34 | — | 0080-elements-1.js |
| naturalKey | 2865 | 17 | — | 0080-elements-1.js |
| naturalMove | 2884 | 11 | — | 0080-elements-1.js |
| mlOn | 2903 | 1 | — | 0080-elements-1.js |
| mlSetup | 2914 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2945 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2947 | 1 | — | 0080-elements-1.js |
| mlFromField | 2951 | 22 | — | 0080-elements-1.js |
| mlPlain | 2973 | 5 | — | 0080-elements-1.js |
| mlChanged | 2980 | 9 | — | 0080-elements-1.js |
| mlText | 2989 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2990 | 2 | — | 0080-elements-1.js |
| mlWords | 2993 | 5 | — | 0080-elements-1.js |
| mlInsert | 2999 | 14 | — | 0080-elements-1.js |
| mlAction | 3014 | 8 | — | 0080-elements-1.js |
| action | 3022 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3112 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3231 | 14 | — | 0080-elements-1.js |
| autosize | 3245 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3267 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3274 | 15 | — | 0080-elements-1.js |
| revealX | 3289 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3312 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3347 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3348 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3382 | 1 | — | 0086-key-modes.js |
| kmParen | 3384 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3390 | 5 | — | 0086-key-modes.js |
| kmBuild | 3395 | 12 | — | 0086-key-modes.js |
| kmTitle | 3407 | 1 | — | 0086-key-modes.js |
| kmChoose | 3408 | 5 | — | 0086-key-modes.js |
| kmSet | 3413 | 4 | — | 0086-key-modes.js |
| kmSync | 3418 | 22 | — | 0086-key-modes.js |
| kmLeave | 3441 | 1 | — | 0086-key-modes.js |
| focusExpr | 3442 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3455 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3474 | 9 | — | 0090-elements-2.js |
| givenExpr | 3490 | 21 | — | 0090-elements-2.js |
| normalizeField | 3511 | 7 | — | 0090-elements-2.js |
| noteField | 3528 | 9 | — | 0090-elements-2.js |
| stepField | 3537 | 13 | — | 0090-elements-2.js |
| syncTyping | 3552 | 1 | — | 0090-elements-2.js |
| exprChanged | 3553 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3574 | 1 | — | 0090-elements-2.js |
| asRead | 3575 | 1 | — | 0090-elements-2.js |
| treeProblem | 3577 | 17 | — | 0090-elements-2.js |
| isOpen | 3595 | 1 | — | 0090-elements-2.js |
| updateMathView | 3599 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3632 | 9 | — | 0090-elements-2.js |
| mathMarks | 3644 | 9 | — | 0090-elements-2.js |
| naturalSource | 3657 | 8 | — | 0090-elements-2.js |
| revealAt | 3665 | 10 | — | 0090-elements-2.js |
| revealIn | 3676 | 5 | — | 0090-elements-2.js |
| inputNotes | 3713 | 75 | — | 0090-elements-2.js |
| withNotes | 3790 | 10 | — | 0090-elements-2.js |
| previewFor | 3802 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3827 | 9 | — | 0090-elements-2.js |
| previewRefs | 3839 | 9 | — | 0090-elements-2.js |
| runPreview | 3848 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3885 | 16 | — | 0090-elements-2.js |
| shownText | 3902 | 6 | — | 0090-elements-2.js |
| displayResult | 3908 | 6 | — | 0090-elements-2.js |
| copyResultText | 3916 | 5 | — | 0090-elements-2.js |
| latexOf | 3924 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3958 | 20 | — | 0090-elements-2.js |
| ungroupText | 3980 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3986 | 4 | — | 0090-elements-2.js |
| resultText | 3990 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4001 | 40 | — | 0090-elements-2.js |
| supText | 4054 | 1 | — | 0090-elements-2.js |
| topApprox | 4056 | 13 | — | 0090-elements-2.js |
| resultLines | 4070 | 7 | — | 0090-elements-2.js |
| hasUnits | 4078 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4084 | 7 | — | 0090-elements-2.js |
| numberNodes | 4094 | 41 | — | 0090-elements-2.js |
| plainInto | 4136 | 14 | — | 0090-elements-2.js |
| groupText | 4156 | 14 | — | 0090-elements-2.js |
| mathWords | 4174 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4238 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4269 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4306 | 7 | — | 0090-elements-2.js |
| showResult | 4313 | 20 | — | 0090-elements-2.js |
| showReply | 4333 | 1 | — | 0090-elements-2.js |
| fitLines | 4336 | 33 | — | 0090-elements-2.js |
| isMathWord | 4372 | 1 | — | 0090-elements-2.js |
| mathResult | 4375 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4586 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4587 | 6 | — | 0090-elements-2.js |
| argName | 4673 | 8 | — | 0090-elements-2.js |
| argNames | 4681 | 1 | — | 0090-elements-2.js |
| kindText | 4682 | 7 | — | 0090-elements-2.js |
| localMessage | 4691 | 16 | — | 0090-elements-2.js |
| sayable | 4715 | 1 | — | 0090-elements-2.js |
| POLE | 4716 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4717 | 1 | — | 0090-elements-2.js |
| typedCall | 4719 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4723 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4734 | 1 | — | 0100-giac-1.js |
| casKind | 4738 | 4 | — | 0100-giac-1.js |
| lateReply | 4742 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4744 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4755 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4756 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4766 | 7 | — | 0100-giac-1.js |
| casHint | 4774 | 13 | — | 0100-giac-1.js |
| casLoad | 4790 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4794 | 9 | — | 0100-giac-1.js |
| casFailText | 4805 | 1 | — | 0100-giac-1.js |
| casPlain | 4812 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4813 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4818 | 6 | — | 0100-giac-1.js |
| casChecks | 4827 | 1 | — | 0100-giac-1.js |
| casSame | 4828 | 1 | — | 0100-giac-1.js |
| casClose | 4828 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4829 | 1 | — | 0100-giac-1.js |
| casCheck | 4829 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4836 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4866 | 21 | — | 0100-giac-1.js |
| casAngled | 4892 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4898 | 12 | — | 0100-giac-1.js |
| casSigned | 4913 | 9 | — | 0100-giac-1.js |
| casTry | 4923 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5069 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5092 | 64 | — | 0100-giac-1.js |
| whyNone | 5157 | 6 | — | 0100-giac-1.js |
| topArgs | 5164 | 10 | — | 0100-giac-1.js |
| orderNote | 5176 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5179 | 1 | — | 0100-giac-1.js |
| engineForm | 5180 | 1 | — | 0100-giac-1.js |
| exactAgain | 5191 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5202 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5240 | 15 | — | 0100-giac-1.js |
| quantityName | 5255 | 1 | — | 0100-giac-1.js |
| dimText | 5257 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5269 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5274 | 25 | — | 0100-giac-1.js |
| showPreview | 5307 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5319 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5320 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5321 | 36 | — | 0100-giac-1.js |
| inchHint | 5360 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5371 | 1 | — | 0100-giac-1.js |
| symbolNote | 5374 | 21 | — | 0100-giac-1.js |
| inchNote | 5395 | 11 | — | 0100-giac-1.js |
| cutMessage | 5407 | 6 | — | 0100-giac-1.js |
| later | 5427 | 1 | — | 0100-giac-1.js |
| commit | 5442 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5462 | 3 | — | 0100-giac-1.js |
| commitWork | 5465 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5750 | 1 | — | 0100-giac-1.js |
| keptStale | 5751 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5755 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5759 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5769 | 12 | — | 0100-giac-1.js |
| keepLine | 5781 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5822 | 20 | — | 0100-giac-1.js |
| releaseKept | 5844 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5876 | 1 | — | 0100-giac-1.js |
| keptCut | 5883 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5934 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5959 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5987 | 16 | — | 0100-giac-1.js |
| definitionMade | 6003 | 26 | — | 0100-giac-1.js |
| setInput | 6029 | 12 | — | 0100-giac-1.js |
| hasAns | 6047 | 1 | — | 0110-giac-2.js |
| ansResolved | 6048 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6069 | 7 | — | 0110-giac-2.js |
| announce | 6101 | 7 | — | 0110-giac-2.js |
| formBoxes | 6134 | 1 | — | 0110-giac-2.js |
| cfRow | 6136 | 1 | — | 0110-giac-2.js |
| cfCol | 6137 | 1 | — | 0110-giac-2.js |
| cfOp | 6138 | 1 | — | 0110-giac-2.js |
| cfBig | 6139 | 1 | — | 0110-giac-2.js |
| cfT | 6140 | 1 | — | 0110-giac-2.js |
| cfLbl | 6141 | 1 | — | 0110-giac-2.js |
| textWidth | 6241 | 1 | — | 0110-giac-2.js |
| cfTeX | 6243 | 1 | — | 0110-giac-2.js |
| renderTeX | 6244 | 4 | — | 0110-giac-2.js |
| scanBox | 6252 | 11 | — | 0110-giac-2.js |
| boxText | 6264 | 5 | — | 0110-giac-2.js |
| asUnknown | 6272 | 5 | — | 0110-giac-2.js |
| formUnknown | 6280 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6282 | 9 | — | 0110-giac-2.js |
| formVar | 6292 | 5 | — | 0110-giac-2.js |
| formValue | 6297 | 10 | — | 0110-giac-2.js |
| eqNames | 6308 | 4 | — | 0110-giac-2.js |
| countEq | 6312 | 1 | — | 0110-giac-2.js |
| formProblems | 6314 | 36 | — | 0110-giac-2.js |
| formMissing | 6351 | 9 | — | 0110-giac-2.js |
| openForm | 6361 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6484 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6546 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6570 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6620 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6624 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6659 | 7 | — | 0110-giac-2.js |
| showCellPos | 6666 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6671 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6700 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6710 | 1 | — | 0110-giac-2.js |
| buildEquations | 6711 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6745 | 2 | — | 0110-giac-2.js |
| removeEquation | 6747 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6758 | 6 | — | 0110-giac-2.js |
| eqSide | 6765 | 5 | — | 0110-giac-2.js |
| solveExpr | 6770 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6784 | 4 | — | 0110-giac-2.js |
| closeForm | 6788 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6800 | 4 | — | 0110-giac-2.js |
| focusBox | 6807 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6816 | 11 | — | 0110-giac-2.js |
| formEnter | 6830 | 17 | — | 0110-giac-2.js |
| formChanged | 6847 | 68 | — | 0110-giac-2.js |
| revealResult | 6919 | 14 | — | 0110-giac-2.js |
| formInsert | 6934 | 17 | — | 0110-giac-2.js |
| formCalculate | 6951 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6984 | 8 | — | 0110-giac-2.js |
| formRestore | 6992 | 8 | — | 0110-giac-2.js |
| formRemember | 7001 | 19 | — | 0110-giac-2.js |
| keepDraft | 7023 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7028 | 5 | — | 0110-giac-2.js |
| formStep | 7034 | 14 | — | 0110-giac-2.js |
| formClear | 7048 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7059 | 23 | — | 0110-giac-2.js |
| matrixCells | 7083 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7093 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7106 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7123 | 11 | — | 0110-giac-2.js |
| pasteValue | 7136 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7144 | 10 | — | 0110-giac-2.js |
| pastedValues | 7155 | 12 | — | 0110-giac-2.js |
| pasteText | 7169 | 6 | — | 0110-giac-2.js |
| clipApi | 7178 | 1 | — | 0110-giac-2.js |
| clipShow | 7181 | 4 | — | 0110-giac-2.js |
| clipLook | 7185 | 8 | — | 0110-giac-2.js |
| clipPaste | 7193 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7206 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7273 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7282 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7311 | 27 | — | 0110-giac-2.js |
| parseBlock | 7338 | 17 | — | 0110-giac-2.js |
| formPaste | 7355 | 42 | — | 0110-giac-2.js |
| splitTop | 7399 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7410 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7453 | 9 | — | 0110-giac-2.js |
| hasX | 7468 | 1 | — | 0110-giac-2.js |
| r6 | 7469 | 1 | — | 0110-giac-2.js |
| eqVars | 7470 | 4 | — | 0110-giac-2.js |
| formGraphable | 7474 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7494 | 12 | — | 0110-giac-2.js |
| around | 7506 | 1 | — | 0110-giac-2.js |
| pairText | 7507 | 1 | — | 0110-giac-2.js |
| formGraph | 7508 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7592 | 11 | — | 0120-giac-3.js |
| plotSystem | 7604 | 15 | — | 0120-giac-3.js |
| matrixRows | 7630 | 15 | — | 0120-giac-3.js |
| graphRoute | 7645 | 39 | — | 0120-giac-3.js |
| graphOf | 7684 | 23 | — | 0120-giac-3.js |
| graphLabel | 7708 | 2 | — | 0120-giac-3.js |
| plottable | 7715 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7724 | 1 | — | 0120-giac-3.js |
| beforeClose | 7726 | 4 | — | 0120-giac-3.js |
| selectBox | 7732 | 17 | — | 0120-giac-3.js |
| firstPart | 7751 | 1 | — | 0120-giac-3.js |
| referenceParts | 7765 | 1 | — | 0120-giac-3.js |
| referenceText | 7766 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7767 | 1 | — | 0120-giac-3.js |
| lineRefs | 7769 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7770 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7797 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7818 | 22 | — | 0120-giac-3.js |
| putAns | 7844 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7855 | 1 | — | 0120-giac-3.js |
| isOwnName | 7866 | 1 | — | 0120-giac-3.js |
| ansApart | 7867 | 1 | — | 0120-giac-3.js |
| ansFixed | 7868 | 12 | — | 0120-giac-3.js |
| ansNot | 7880 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7894 | 1 | — | 0120-giac-3.js |
| hasConstant | 7927 | 4 | — | 0120-giac-3.js |
| rowValue | 7932 | 9 | — | 0120-giac-3.js |
| insertText | 7944 | 1 | — | 0120-giac-3.js |
| wrapValue | 7945 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7948 | 7 | — | 0120-giac-3.js |
| roundHowText | 7956 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7962 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7968 | 1 | — | 0120-giac-3.js |
| sureZeros | 7973 | 5 | — | 0120-giac-3.js |
| farFrom | 7979 | 8 | — | 0120-giac-3.js |
| halfUlp | 7988 | 1 | — | 0120-giac-3.js |
| keptValue | 7996 | 8 | — | 0120-giac-3.js |
| applyUnc | 8006 | 1 | — | 0120-giac-3.js |
| settlePM | 8011 | 1 | — | 0120-giac-3.js |
| settleUnc | 8016 | 23 | — | 0120-giac-3.js |
| pmRight | 8056 | 1 | — | 0120-giac-3.js |
| lossKind | 8057 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8072 | 1 | — | 0120-giac-3.js |
| lossFound | 8076 | 18 | — | 0120-giac-3.js |
| settleLoss | 8096 | 35 | — | 0120-giac-3.js |
| lossPreview | 8133 | 6 | — | 0120-giac-3.js |
| decParts | 8141 | 1 | — | 0120-giac-3.js |
| sigDigits | 8143 | 1 | — | 0120-giac-3.js |
| roundSig | 8145 | 1 | — | 0120-giac-3.js |
| decAgree | 8147 | 1 | — | 0120-giac-3.js |
| curPrecision | 8149 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8153 | 1 | — | 0120-giac-3.js |
| ansBack | 8169 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8187 | 1 | — | 0120-giac-3.js |
| bigGet | 8193 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8196 | 1 | — | 0120-giac-3.js |
| bigTried | 8197 | 1 | — | 0120-giac-3.js |
| hpGet | 8198 | 1 | — | 0120-giac-3.js |
| selUnc | 8202 | 5 | — | 0120-giac-3.js |
| lineUsable | 8208 | 1 | — | 0120-giac-3.js |
| refApprox | 8210 | 7 | — | 0120-giac-3.js |
| refineRefs | 8221 | 36 | — | 0120-giac-3.js |
| askExact | 8263 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8271 | 10 | — | 0120-giac-3.js |
| knowSure | 8283 | 26 | — | 0120-giac-3.js |
| sureRefs | 8310 | 6 | — | 0120-giac-3.js |
| lineAgain | 8321 | 1 | — | 0120-giac-3.js |
| ungrouped | 8322 | 1 | — | 0120-giac-3.js |
| bigExact | 8323 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8364 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8376 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8382 | 4 | — | 0120-giac-3.js |
| insertResult | 8387 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8425 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8434 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8436 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8442 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8443 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8451 | 1 | — | 0120-giac-3.js |
| renderHistory | 8459 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8498 | 4 | — | 0120-giac-3.js |
| drawOlder | 8502 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8517 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8521 | 12 | — | 0120-giac-3.js |
| historyItem | 8534 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8597 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8623 | 16 | — | 0120-giac-3.js |
| oneItems | 8646 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8647 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8648 | 11 | — | 0120-giac-3.js |
| oneLines | 8659 | 14 | — | 0120-giac-3.js |
| edgeFade | 8675 | 6 | — | 0120-giac-3.js |
| fadeSel | 8685 | 1 | — | 0120-giac-3.js |
| fadesIn | 8686 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8699 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8711 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8742 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8794 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8795 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8803 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8838 | 1 | — | 0120-giac-3.js |
| historyMenu | 8839 | 93 | — | 0120-giac-3.js |
| functionOfX | 8935 | 8 | — | 0120-giac-3.js |
| outerParens | 8944 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8963 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9022 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9032 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9042 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9055 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9059 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9071 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9073 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9086 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9089 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9109 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9115 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9116 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9123 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9153 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9154 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9158 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9176 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9294 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9341 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9532 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9594 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9629 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9650 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10764 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10778 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10781 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10787 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10788 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10805 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10809 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10810 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10822 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10832 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10894 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10934 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11066 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11108 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11115 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11116 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11128 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11129 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11130 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11131 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11137 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11163 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11174 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11188 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11254 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11296 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11305 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11314 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11323 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11333 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11349 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11358 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11374 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11379 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11391 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11392 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11394 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11397 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11403 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11416 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11417 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11419 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11426 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11444 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11455 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11460 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11474 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11490 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11497 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11505 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11506 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11555 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11557 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11601 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11619 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11627 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11648 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11649 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11662 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11678 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11712 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11726 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11733 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11734 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11746 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11751 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11911 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11921 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11939 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11948 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11969 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11975 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11996 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12002 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12012 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12027 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12059 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12064 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12103 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12133 | 4 | — | 0150-a-line-of-the.js |
| layers | 12137 | 17 | — | 0150-a-line-of-the.js |
| panel | 12156 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12201 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12276 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12284 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12301 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12358 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12363 | 14 | — | 0160-examples.js |
| runStarter | 12377 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12387 | 1 | — | 0160-examples.js |
| useExample | 12529 | 5 | — | 0160-examples.js |
| openExamples | 12534 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12568 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12608 | 7 | — | 0170-catalogs.js |
| catName | 12652 | 1 | — | 0170-catalogs.js |
| openCatalog | 12805 | 68 | — | 0170-catalogs.js |
| localName | 12878 | 8 | — | 0170-catalogs.js |
| catalogRow | 12886 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12926 | 6 | — | 0170-catalogs.js |
| argSep | 12934 | 1 | — | 0170-catalogs.js |
| syntaxText | 12935 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12946 | 4 | — | 0170-catalogs.js |
| useItem | 12950 | 5 | — | 0170-catalogs.js |
| unitText | 12992 | 5 | — | 0170-catalogs.js |
| loadSugData | 12997 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13004 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13032 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13048 | 15 | — | 0170-catalogs.js |
| unitsIn | 13065 | 14 | — | 0170-catalogs.js |
| unitNote | 13079 | 1 | — | 0170-catalogs.js |
| conversionChips | 13118 | 13 | — | 0170-catalogs.js |
| nameChips | 13133 | 40 | — | 0170-catalogs.js |
| unitCategory | 13174 | 4 | — | 0170-catalogs.js |
| showSuggest | 13178 | 11 | — | 0170-catalogs.js |
| applySuggest | 13190 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13217 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13259 | 62 | — | 0170-catalogs.js |
| argContext | 13327 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13345 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13382 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13414 | 1 | — | 0180-plot.js |
| topParts | 13416 | 12 | — | 0180-plot.js |
| topEquals | 13429 | 9 | — | 0180-plot.js |
| polarText | 13439 | 1 | — | 0180-plot.js |
| lineItems | 13441 | 28 | — | 0180-plot.js |
| equal2dKey | 13473 | 1 | — | 0180-plot.js |
| equal2dFor | 13474 | 9 | — | 0180-plot.js |
| plotItems | 13483 | 7 | — | 0180-plot.js |
| itemDefines | 13493 | 1 | — | 0180-plot.js |
| boxKind | 13508 | 1 | — | 0180-plot.js |
| tRange | 13510 | 1 | — | 0180-plot.js |
| sampleCurve | 13512 | 28 | — | 0180-plot.js |
| marchCells | 13542 | 48 | — | 0180-plot.js |
| gridAxis | 13590 | 1 | — | 0180-plot.js |
| computeImplicit | 13592 | 50 | — | 0180-plot.js |
| implicitWindow | 13643 | 8 | — | 0180-plot.js |
| shownExpr | 13654 | 1 | — | 0180-plot.js |
| setItems | 13655 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13695 | 1 | — | 0190-sliders.js |
| fkLetters | 13698 | 4 | — | 0190-sliders.js |
| sliderLetters | 13702 | 10 | — | 0190-sliders.js |
| withSliders | 13713 | 4 | — | 0190-sliders.js |
| sliderOf | 13720 | 9 | — | 0190-sliders.js |
| sliderSet | 13729 | 5 | — | 0190-sliders.js |
| sliderValues | 13734 | 5 | — | 0190-sliders.js |
| sliderShown | 13739 | 1 | — | 0190-sliders.js |
| sliderBox | 13742 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13870 | 22 | — | 0190-sliders.js |
| sliderGif | 13894 | 39 | — | 0190-sliders.js |
| frameWithBand | 13934 | 12 | — | 0190-sliders.js |
| closedCurve | 13948 | 6 | — | 0190-sliders.js |
| selfCrossings | 13960 | 35 | — | 0190-sliders.js |
| crossesItself | 13995 | 38 | — | 0190-sliders.js |
| polarCover | 14042 | 40 | — | 0190-sliders.js |
| overlapShare | 14082 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14122 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14153 | 1 | — | 0190-sliders.js |
| curveValue | 14154 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14172 | 23 | — | 0190-sliders.js |
| computeCurves | 14195 | 12 | — | 0190-sliders.js |
| curvesBox | 14208 | 8 | — | 0190-sliders.js |
| drawCurves | 14216 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14236 | 10 | — | 0190-sliders.js |
| openPlot | 14246 | 212 | — | 0190-sliders.js |
| openPlotWith | 14466 | 30 | — | 0190-sliders.js |
| askEngine | 14501 | 4 | — | 0190-sliders.js |
| askNumber | 14510 | 4 | — | 0190-sliders.js |
| askText | 14516 | 1 | — | 0190-sliders.js |
| withoutC | 14520 | 8 | — | 0190-sliders.js |
| applyPending | 14529 | 45 | — | 0190-sliders.js |
| compute | 14574 | 98 | — | 0190-sliders.js |
| autoView | 14672 | 50 | — | 0190-sliders.js |
| ctlRoom | 14723 | 4 | — | 0190-sliders.js |
| withoutRoom | 14728 | 5 | — | 0190-sliders.js |
| gifRoom | 14734 | 5 | — | 0190-sliders.js |
| niceStep | 14739 | 6 | — | 0190-sliders.js |
| fmt | 14746 | 7 | — | 0190-sliders.js |
| gridValues | 14755 | 8 | — | 0190-sliders.js |
| viewOk | 14764 | 4 | — | 0190-sliders.js |
| draw | 14768 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14879 | 27 | — | 0190-sliders.js |
| shortValue | 14908 | 10 | — | 0190-sliders.js |
| zoom | 14918 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14949 | 134 | — | 0190-sliders.js |
| showPoint | 15083 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15109 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15157 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15158 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15163 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15179 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15183 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15184 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15199 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15228 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15238 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15259 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15311 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15315 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15316 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15318 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15322 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15333 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15344 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15354 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15380 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15396 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15417 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15424 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15431 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15450 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15468 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15470 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15483 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15510 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15512 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15517 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15530 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15538 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15540 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15560 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15583 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15589 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15596 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15615 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15646 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15658 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15671 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15673 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15678 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15684 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15685 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15687 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15688 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15695 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15706 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15734 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15802 | 62 | — | 0230-area.js |
| syncAreaBox | 15865 | 8 | — | 0230-area.js |
| setAreaOpen | 15875 | 11 | — | 0230-area.js |
| revToggled | 15888 | 11 | — | 0230-area.js |
| revFailed | 15907 | 6 | — | 0230-area.js |
| revLit | 15913 | 1 | — | 0230-area.js |
| revTo3d | 15914 | 25 | — | 0230-area.js |
| revHint | 15941 | 13 | — | 0230-area.js |
| revReady | 15956 | 7 | — | 0230-area.js |
| buildShapes | 15967 | 27 | — | 0230-area.js |
| buildShapes2d | 15994 | 1 | — | 0230-area.js |
| drawShape2d | 15997 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16009 | 23 | — | 0230-area.js |
| areaG | 16032 | 1 | — | 0230-area.js |
| areaTyped | 16036 | 1 | — | 0230-area.js |
| areaPairChanged | 16037 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16109 | 16 | — | 0230-area.js |
| findCrossings | 16129 | 35 | — | 0230-area.js |
| crossingsOver | 16167 | 12 | — | 0230-area.js |
| niceNumber | 16181 | 14 | — | 0230-area.js |
| short | 16195 | 1 | — | 0230-area.js |
| splitRoots | 16197 | 8 | — | 0230-area.js |
| computeArea | 16208 | 11 | — | 0230-area.js |
| areaNotDrawn | 16220 | 10 | — | 0230-area.js |
| areaKey | 16231 | 4 | — | 0230-area.js |
| showAreaMode | 16235 | 7 | — | 0230-area.js |
| setAreaMode | 16242 | 11 | — | 0230-area.js |
| revealArea | 16254 | 9 | — | 0230-area.js |
| computeAreaOnly | 16264 | 75 | — | 0230-area.js |
| seriesY | 16341 | 11 | — | 0230-area.js |
| drawArea | 16352 | 88 | — | 0230-area.js |
| fmtK | 16441 | 5 | — | 0230-area.js |
| revState | 16447 | 4 | — | 0230-area.js |
| revUndoable | 16451 | 12 | — | 0230-area.js |
| revRestore | 16463 | 7 | — | 0230-area.js |
| revOpen | 16471 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16490 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16491 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16493 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16498 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16510 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16513 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16528 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16562 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16569 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16577 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16598 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16608 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16612 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16667 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16669 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16807 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16834 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16917 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17063 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17095 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17108 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17124 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17125 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17127 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17139 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17152 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17159 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17163 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17174 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17380 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17397 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17562 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17580 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17583 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17607 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17627 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17634 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17659 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17672 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17738 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17851 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17886 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17899 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17929 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17951 | 1 | — | 0260-volume.js |
| shapeTo3d | 17953 | 7 | — | 0260-volume.js |
| buildVolume3d | 17960 | 143 | — | 0260-volume.js |
| volumeAuto | 18105 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18117 | 6 | — | 0260-volume.js |
| drawSphere | 18125 | 26 | — | 0260-volume.js |
| clearVolume | 18152 | 8 | — | 0260-volume.js |
| setVolumeShade | 18162 | 15 | — | 0260-volume.js |
| solidNow | 18185 | 7 | — | 0260-volume.js |
| showSolidValues | 18192 | 17 | — | 0260-volume.js |
| solidRefresh | 18210 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18215 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18222 | 30 | — | 0260-volume.js |
| volumeSetup | 18253 | 10 | — | 0260-volume.js |
| realRegion | 18273 | 10 | — | 0260-volume.js |
| findRealRegion | 18283 | 58 | — | 0260-volume.js |
| signChanges | 18342 | 9 | — | 0260-volume.js |
| polar | 18351 | 1 | — | 0260-volume.js |
| regionExpr | 18354 | 6 | — | 0260-volume.js |
| regionNumeric | 18362 | 10 | — | 0260-volume.js |
| regionDigits | 18373 | 1 | — | 0260-volume.js |
| regionExact | 18379 | 1 | — | 0260-volume.js |
| regionIntegral | 18382 | 9 | — | 0260-volume.js |
| aboutValue | 18392 | 1 | — | 0260-volume.js |
| computeVolume | 18395 | 32 | — | 0260-volume.js |
| encOffer | 18430 | 9 | — | 0260-volume.js |
| computeSurface | 18441 | 64 | — | 0260-volume.js |
| encD | 18528 | 1 | — | 0260-volume.js |
| encGrid | 18530 | 5 | — | 0260-volume.js |
| encParts | 18536 | 22 | — | 0260-volume.js |
| encEdge | 18560 | 14 | — | 0260-volume.js |
| nearSimples | 18575 | 12 | — | 0260-volume.js |
| nearSimple | 18587 | 1 | — | 0260-volume.js |
| shiftSq | 18589 | 1 | — | 0260-volume.js |
| encValues | 18591 | 1 | — | 0260-volume.js |
| encRound | 18593 | 39 | — | 0260-volume.js |
| encRect | 18634 | 33 | — | 0260-volume.js |
| encSum | 18669 | 28 | — | 0260-volume.js |
| encNumeric | 18699 | 6 | — | 0260-volume.js |
| encText | 18706 | 12 | — | 0260-volume.js |
| encExpr | 18720 | 13 | — | 0260-volume.js |
| encIntegral | 18735 | 20 | — | 0260-volume.js |
| encRegion | 18758 | 34 | — | 0260-volume.js |
| computeEnclosed | 18793 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18883 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18884 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18897 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18909 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18930 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18932 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19032 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19105 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19122 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19122 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19124 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19131 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19146 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19154 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19160 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19194 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19204 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19216 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19300 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19306 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19315 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19394 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19396 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19405 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19430 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19461 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19527 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19547 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19560 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19571 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19572 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19578 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19636 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19637 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19637 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19638 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19639 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19640 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19641 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19678 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19692 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19693 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19699 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19723 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19732 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19767 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19774 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19777 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19784 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19802 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19808 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19834 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19841 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19846 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19847 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20035 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20048 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20098 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20106 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20122 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20156 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20174 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20175 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20182 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20188 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20200 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20205 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20220 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20239 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20260 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20310 | 10 | — | 0290-3d-plot-1.js |
| labText | 20321 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20324 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20325 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20336 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20351 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20356 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20375 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20390 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20419 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20421 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20423 | 1 | — | 0290-3d-plot-1.js |
| digits | 20425 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20435 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20439 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20446 | 29 | — | 0290-3d-plot-1.js |
| digText | 20476 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20485 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20487 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20489 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20493 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20505 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20585 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20594 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20610 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20617 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20790 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20817 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20846 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20867 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20879 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20892 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20905 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20963 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20966 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20995 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21073 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21104 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21145 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21190 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21197 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21203 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21212 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21217 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21223 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21224 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21225 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21229 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21230 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21231 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21239 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21291 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21315 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21372 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21402 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21435 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21459 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21466 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21525 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21532 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21743 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21762 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21805 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21808 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21809 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21811 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21815 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21821 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21936 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21985 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22005 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22140 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22153 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22210 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22331 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22496 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22539 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22740 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22761 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22763 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22774 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22793 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22824 | 1 | — | 0310-3d-plot-3.js |
| pp | 22826 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22829 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22836 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22846 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22853 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22891 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22931 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22939 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22946 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22976 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22978 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22985 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23002 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23016 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23091 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23206 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23276 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23305 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23358 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23383 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23442 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23454 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23706 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23710 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24497 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24510 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24531 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24562 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24782 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24783 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24785 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24794 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24795 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24797 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24800 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24801 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24807 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24818 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24819 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24832 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24865 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24879 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24899 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24922 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24946 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24967 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24982 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25002 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25028 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25039 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25063 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25076 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25102 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25639 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25645 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25647 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25666 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25724 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25728 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25734 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25742 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25754 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25960 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25963 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25966 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25967 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25968 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25994 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26001 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26013 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26022 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26042 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26065 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26071 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26075 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26094 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26132 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26176 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26210 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26212 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26213 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26219 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26221 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26233 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26246 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26258 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26269 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26288 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26301 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26323 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26330 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26342 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26347 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26392 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26420 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26435 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26472 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26540 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26760 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26785 | 14 | — | 0380-user-definitions.js |
| noteNames | 26800 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26819 | 8 | — | 0380-user-definitions.js |
| noArgument | 26828 | 1 | — | 0380-user-definitions.js |
| savedForm | 26830 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26835 | 30 | — | 0380-user-definitions.js |
| renameDef | 26869 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26880 | 5 | — | 0380-user-definitions.js |
| defsNow | 26886 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26892 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26908 | 1 | — | 0380-user-definitions.js |
| openDefs | 26909 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27064 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27072 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27091 | 9 | — | 0390-exchange-rates.js |
| openRates | 27100 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27135 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27145 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27146 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27155 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27166 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27176 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27220 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27241 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27253 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27266 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27279 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27280 | 28 | — | 0400-history-search-selection.js |
| selKey | 27313 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27314 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27338 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27363 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27371 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27400 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27408 | 12 | — | 0400-history-search-selection.js |
| selMore | 27420 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27493 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27498 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27510 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27511 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27527 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27536 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27562 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27588 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27602 | 7 | — | 0410-memory-keys.js |
| showMemory | 27609 | 10 | — | 0410-memory-keys.js |
| memOp | 27625 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27643 | 3 | — | 0410-memory-keys.js |
| memAdd | 27648 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27717 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27731 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27736 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27753 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27763 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27769 | 5 | — | 0420-what-is-new.js |
| closeNews | 27776 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27777 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27833 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27856 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27857 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27860 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27871 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27873 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27902 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27912 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27917 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27926 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27976 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27978 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27994 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28003 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28012 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28030 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28052 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28070 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28079 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28096 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28099 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28105 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28114 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28124 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28135 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28159 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28180 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28181 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28195 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28201 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28207 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28222 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28326 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28333 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28361 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28367 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28376 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28383 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28390 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28392 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28398 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28403 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28408 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28409 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28410 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28419 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28424 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28435 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28442 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28466 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28469 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28486 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28517 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28524 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28527 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28530 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28534 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28545 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28564 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28783 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28801 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28803 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28811 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28814 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28823 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28830 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28837 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28865 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28866 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28870 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28882 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28896 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28958 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28991 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29079 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29092 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 29125 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29189 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29191 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29229 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29236 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29238 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29239 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29241 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29241 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29243 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29245 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29248 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29252 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29252 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29254 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29255 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29256 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29258 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29260 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29273 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29277 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29278 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29282 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29341 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29351 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29361 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29459 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29533 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29582 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29656 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29696 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29702 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29760 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29767 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29769 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29789 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29790 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29791 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29793 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29796 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29797 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29843 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29858 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29862 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29868 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29874 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29920 | 1 | — | 0450-conversion.js |
| fuelFrom | 29921 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29924 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29943 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29945 | 5 | — | 0460-statistics-1.js |
| statNum | 29951 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29966 | 5 | — | 0460-statistics-1.js |
| statVal | 29975 | 4 | — | 0460-statistics-1.js |
| statPlain | 29987 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29998 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30010 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30022 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30035 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30042 | 4 | — | 0460-statistics-1.js |
| statMedian | 30052 | 1 | — | 0460-statistics-1.js |
| statSum | 30056 | 5 | — | 0460-statistics-1.js |
| statOne | 30062 | 17 | — | 0460-statistics-1.js |
| allSame | 30082 | 1 | — | 0460-statistics-1.js |
| statLine | 30085 | 17 | — | 0460-statistics-1.js |
| statR2 | 30104 | 10 | — | 0460-statistics-1.js |
| statModels | 30115 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30232 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30245 | 21 | — | 0460-statistics-1.js |
| slipKey | 30294 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30296 | 155 | — | 0460-statistics-1.js |
| importDecode | 30466 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30483 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30504 | 7 | — | 0460-statistics-1.js |
| importParse | 30512 | 33 | — | 0460-statistics-1.js |
| importFailText | 30545 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30556 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30571 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30646 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30670 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30676 | 2 | — | 0460-statistics-1.js |
| noteWord | 30680 | 1 | — | 0460-statistics-1.js |
| noteUses | 30682 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30696 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31370 | 9 | — | 0460-statistics-1.js |
| DISTS | 31380 | 7 | — | 0460-statistics-1.js |
| distCheck | 31389 | 7 | — | 0460-statistics-1.js |
| distPdf | 31397 | 14 | — | 0460-statistics-1.js |
| distMoments | 31432 | 7 | — | 0470-statistics-2.js |
| distRange | 31439 | 8 | — | 0470-statistics-2.js |
| distExpr | 31453 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31470 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31513 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31541 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31557 | 8 | — | 0470-statistics-2.js |
| tickNum | 31565 | 1 | — | 0470-statistics-2.js |
| binStep | 31569 | 10 | — | 0470-statistics-2.js |
| statPoly | 31580 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31601 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31603 | 1 | — | 0470-statistics-2.js |
| statsNow | 31609 | 1 | — | 0470-statistics-2.js |
| statsWith | 31616 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31628 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31651 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31665 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32407 | 5 | — | 0470-statistics-2.js |
| convertPane | 32414 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32421 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32845 | 1 | — | 0480-tools-1.js |
| toolMatches | 32846 | 6 | — | 0480-tools-1.js |
| toolTexts | 32857 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32870 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32879 | 4 | — | 0480-tools-1.js |
| toolMoment | 32888 | 1 | — | 0480-tools-1.js |
| toolCopy | 32889 | 1 | — | 0480-tools-1.js |
| toolKeep | 32890 | 1 | — | 0480-tools-1.js |
| toolMemo | 32892 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32893 | 1 | — | 0480-tools-1.js |
| itApi | 32894 | 8 | — | 0480-tools-1.js |
| loadCAD | 32903 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32909 | 4 | — | 0480-tools-1.js |
| cadApi | 32913 | 12 | — | 0480-tools-1.js |
| openCAD | 32925 | 4 | — | 0480-tools-1.js |
| pickCad | 32931 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32956 | 8 | — | 0480-tools-1.js |
| cadArrived | 32964 | 26 | — | 0480-tools-1.js |
| loadAR | 32991 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32994 | 4 | — | 0480-tools-1.js |
| arApi | 33000 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33007 | 3 | — | 0480-tools-1.js |
| loadTech | 33013 | 4 | — | 0480-tools-1.js |
| jsonOf | 33017 | 1 | — | 0480-tools-1.js |
| techApi | 33018 | 23 | — | 0480-tools-1.js |
| openTech | 33041 | 3 | — | 0480-tools-1.js |
| openToolLine | 33045 | 1 | — | 0480-tools-1.js |
| itKindOf | 33050 | 15 | — | 0480-tools-1.js |
| itWork | 33065 | 4 | — | 0480-tools-1.js |
| itPreview | 33070 | 8 | — | 0480-tools-1.js |
| itCommit | 33079 | 11 | — | 0480-tools-1.js |
| updateItBand | 33093 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33109 | 3 | — | 0480-tools-1.js |
| useTool | 33112 | 11 | — | 0480-tools-1.js |
| toolRow | 33123 | 5 | — | 0480-tools-1.js |
| openTools | 33128 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33194 | 2 | — | 0480-tools-1.js |
| PV | 33197 | 23 | — | 0480-tools-1.js |
| PHYS | 33222 | 144 | — | 0480-tools-1.js |
| sigDigits | 33367 | 8 | — | 0480-tools-1.js |
| sigRound | 33377 | 13 | — | 0480-tools-1.js |
| unitShow | 33391 | 1 | — | 0480-tools-1.js |
| supNum | 33392 | 1 | — | 0480-tools-1.js |
| unitDim | 33395 | 8 | — | 0480-tools-1.js |
| closedExpr | 33406 | 1 | — | 0480-tools-1.js |
| physValue | 33407 | 16 | — | 0480-tools-1.js |
| physParse | 33424 | 6 | — | 0480-tools-1.js |
| physSolve | 33431 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33473 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33668 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33669 | 1 | — | 0480-tools-1.js |
| prRng | 33672 | 5 | — | 0480-tools-1.js |
| prGcd | 33677 | 1 | — | 0480-tools-1.js |
| prQ | 33678 | 1 | — | 0480-tools-1.js |
| prQtext | 33679 | 1 | — | 0480-tools-1.js |
| prPoly | 33682 | 9 | — | 0480-tools-1.js |
| prMake | 33692 | 75 | — | 0480-tools-1.js |
| prSteps | 33768 | 1 | — | 0480-tools-1.js |
| prAsk | 33769 | 6 | — | 0480-tools-1.js |
| prAnswer | 33776 | 8 | — | 0480-tools-1.js |
| prParts | 33785 | 7 | — | 0480-tools-1.js |
| prJudge | 33793 | 23 | — | 0480-tools-1.js |
| prHint | 33817 | 11 | — | 0480-tools-1.js |
| prRedo | 33828 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33829 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33830 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33834 | 2 | — | 0480-tools-1.js |
| prIsIT | 33836 | 1 | — | 0480-tools-1.js |
| prSub | 33837 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33838 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33839 | 76 | — | 0480-tools-1.js |
| prAskIT | 33915 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33941 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33953 | 18 | — | 0480-tools-1.js |
| prHintIT | 33972 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34000 | 32 | — | 0480-tools-1.js |
| itGoName | 34148 | 6 | — | 0490-tools-2.js |
| itGo | 34154 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34159 | 23 | — | 0490-tools-2.js |
| openITIndex | 34182 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34196 | 13 | — | 0490-tools-2.js |
| prPrint | 34209 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34219 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34329 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34413 | 1 | — | 0490-tools-2.js |
| cardOf | 34422 | 1 | — | 0490-tools-2.js |
| levelName | 34423 | 1 | — | 0490-tools-2.js |
| openLearn | 34424 | 30 | — | 0490-tools-2.js |
| cardGraph | 34455 | 37 | — | 0490-tools-2.js |
| cardExample | 34496 | 18 | — | 0490-tools-2.js |
| cardSection | 34514 | 1 | — | 0490-tools-2.js |
| symLearned | 34531 | 1 | — | 0490-tools-2.js |
| symDictInto | 34532 | 25 | — | 0490-tools-2.js |
| symExample | 34561 | 7 | — | 0490-tools-2.js |
| symSlider | 34569 | 28 | — | 0490-tools-2.js |
| openSymCard | 34598 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34625 | 33 | — | 0490-tools-2.js |
| openCard | 34659 | 34 | — | 0490-tools-2.js |
| autoArgs | 34694 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34695 | 27 | — | 0490-tools-2.js |
| keyWhere | 34726 | 8 | — | 0490-tools-2.js |
| howShown | 34734 | 1 | — | 0490-tools-2.js |
| howGo | 34735 | 1 | — | 0490-tools-2.js |
| howRow | 34736 | 9 | — | 0490-tools-2.js |
| cardForLine | 34746 | 24 | — | 0490-tools-2.js |
| cardKeys | 34771 | 1 | — | 0490-tools-2.js |
| cardHow | 34776 | 7 | — | 0490-tools-2.js |
| lsE | 34784 | 1 | — | 0490-tools-2.js |
| lsS | 34785 | 1 | — | 0490-tools-2.js |
| ownText | 34787 | 1 | — | 0490-tools-2.js |
| lessonFill | 34798 | 10 | — | 0490-tools-2.js |
| prHow | 34810 | 1 | — | 0490-tools-2.js |
| unitSheet | 34813 | 10 | — | 0490-tools-2.js |
| newestLine | 34826 | 1 | — | 0490-tools-2.js |
| openToolId | 34827 | 1 | — | 0490-tools-2.js |
| open3dTry | 34828 | 7 | — | 0490-tools-2.js |
| needLine | 34835 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34836 | 36 | — | 0490-tools-2.js |
| openAppCard | 34872 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34891 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34896 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34904 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34916 | 8 | — | 0500-lists.js |
| openLists | 34924 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34948 | 2 | — | 0510-result-actions.js |
| copyActs | 34950 | 1 | — | 0510-result-actions.js |
| valueSheet | 34951 | 6 | — | 0510-result-actions.js |
| resultSheet | 34965 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34978 | 7 | — | 0510-result-actions.js |
| keepResult | 34992 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35166 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35374 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35416 | 1 | — | 0520-settings.js |
| updateChips | 35417 | 12 | — | 0520-settings.js |
| fitBar | 35437 | 6 | — | 0520-settings.js |
| fitEntry | 35462 | 25 | — | 0520-settings.js |
| fieldInSight | 35489 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35499 | 10 | — | 0520-settings.js |
| precisionOther | 35510 | 6 | — | 0520-settings.js |
| cycle | 35516 | 7 | — | 0520-settings.js |
| quickNow | 35527 | 1 | — | 0520-settings.js |
| quickSheet | 35528 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35550 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35572 | 5 | — | 0530-about.js |
| shareApp | 35578 | 6 | — | 0530-about.js |
| sendFeedback | 35586 | 9 | — | 0530-about.js |
| openAbout | 35595 | 51 | — | 0530-about.js |
| loadLicenses | 35647 | 10 | — | 0530-about.js |
| openLicenses | 35657 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35686 | 1 | — | 0540-pro.js |
| proPrompt | 35692 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35729 | 5 | — | 0540-pro.js |
| openTerms | 35737 | 1 | — | 0540-pro.js |
| cautionLine | 35743 | 4 | — | 0540-pro.js |
| joinSentences | 35748 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35753 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35765 | 1 | — | 0540-pro.js |
| PRO_LINE | 35767 | 24 | — | 0540-pro.js |
| PRO_INFO | 35792 | 32 | — | 0540-pro.js |
| proFeatures | 35828 | 7 | — | 0540-pro.js |
| proIco | 35858 | 6 | — | 0540-pro.js |
| freeFeatures | 35865 | 6 | — | 0540-pro.js |
| openPro | 35871 | 7 | — | 0540-pro.js |
| proStrip | 35882 | 18 | — | 0540-pro.js |
| fillPro | 35900 | 78 | — | 0540-pro.js |
| buyPro | 35978 | 4 | — | 0540-pro.js |
| restorePro | 35982 | 5 | — | 0540-pro.js |
| proChanged | 35988 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36004 | 30 | — | 0550-export.js |
| plainNumber | 36039 | 4 | — | 0550-export.js |
| clearHistImport | 36051 | 4 | histImport | 0550-export.js |
| importHistory | 36055 | 6 | histImport | 0550-export.js |
| csvContext | 36076 | 6 | — | 0550-export.js |
| readContext | 36082 | 13 | — | 0550-export.js |
| mapSnapshot | 36095 | 1 | — | 0550-export.js |
| fitFormOk | 36100 | 1 | — | 0550-export.js |
| histArith | 36101 | 1 | — | 0550-export.js |
| histValueOk | 36102 | 1 | — | 0550-export.js |
| saysExact | 36105 | 1 | — | 0550-export.js |
| keptValueOk | 36106 | 1 | — | 0550-export.js |
| histDec | 36114 | 1 | — | 0550-export.js |
| histKindCell | 36122 | 1 | — | 0550-export.js |
| histValueCell | 36130 | 1 | — | 0550-export.js |
| histSolFits | 36133 | 9 | — | 0550-export.js |
| histValueFits | 36145 | 21 | — | 0550-export.js |
| histToolFromFile | 36170 | 15 | — | 0550-export.js |
| exprForm | 36189 | 1 | — | 0550-export.js |
| histKeyExpr | 36190 | 1 | — | 0550-export.js |
| histFromComma | 36192 | 7 | — | 0550-export.js |
| histFromFile | 36203 | 6 | — | 0550-export.js |
| histExprFromFile | 36212 | 4 | — | 0550-export.js |
| histMinute | 36218 | 1 | — | 0550-export.js |
| histFileSame | 36231 | 23 | — | 0550-export.js |
| histAnswerKey | 36257 | 6 | — | 0550-export.js |
| histSameLine | 36266 | 2 | — | 0550-export.js |
| renumberRead | 36272 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36287 | 6 | — | 0550-export.js |
| parseHistoryFile | 36294 | 94 | — | 0550-export.js |
| histCsvKey | 36413 | 1 | — | 0550-export.js |
| readHistoryFile | 36422 | 85 | histPinned | 0550-export.js |
| historyFileText | 36511 | 1 | — | 0550-export.js |
| exportHistory | 36514 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36545 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36550 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36558 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36568 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36574 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36583 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36601 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36631 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36654 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36661 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36698 | 7 | — | 0570-back-pause.js |
| resetKeys | 36709 | 5 | — | 0570-back-pause.js |
| resetSheet | 36714 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36739 | 12 | — | 0570-back-pause.js |
| undoReady | 36753 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36757 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36759 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36762 | 7 | — | 0570-back-pause.js |
| resetAll | 36769 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36799 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36808 | 23 | — | 0570-back-pause.js |
| defsOf | 36831 | 1 | — | 0570-back-pause.js |
| namesGone | 36833 | 10 | — | 0570-back-pause.js |
| putBackLater | 36846 | 7 | — | 0570-back-pause.js |
| lostSheet | 36855 | 10 | — | 0570-back-pause.js |
| resetUndo | 36865 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36926 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36935 | 4 | — | 0570-back-pause.js |
| plainObj | 36939 | 1 | — | 0570-back-pause.js |
| keptInner | 36941 | 1 | — | 0570-back-pause.js |
| nameOk | 36943 | 1 | — | 0570-back-pause.js |
| textOk | 36944 | 1 | — | 0570-back-pause.js |
| defVarOk | 36945 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36946 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36949 | 2 | — | 0570-back-pause.js |
| backupValue | 36952 | 57 | — | 0570-back-pause.js |
| backupCheck | 37012 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37061 | 4 | — | 0570-back-pause.js |
| utf8Size | 37086 | 10 | — | 0570-back-pause.js |
| megabytes | 37096 | 1 | — | 0570-back-pause.js |
| groupedInt | 37097 | 1 | — | 0570-back-pause.js |
| backupOver | 37099 | 35 | — | 0570-back-pause.js |
| backupData | 37135 | 24 | — | 0570-back-pause.js |
| backupExport | 37159 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37196 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37210 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37228 | 13 | — | 0570-back-pause.js |
| backupArrived | 37242 | 7 | — | 0570-back-pause.js |
| backupSheet | 37250 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37280 | 1 | — | 0570-back-pause.js |
| defineEach | 37282 | 13 | — | 0570-back-pause.js |
| backupApply | 37295 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37346 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37347 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37380 | 3 | — | 0580-boot.js |
| activeSkin | 37383 | 1 | — | 0580-boot.js |
| skinFace | 37385 | 6 | — | 0580-boot.js |
| openSettingAt | 37392 | 8 | — | 0580-boot.js |
| openThemes | 37401 | 5 | — | 0580-boot.js |
| closeSkinTip | 37411 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37412 | 21 | skinTip | 0580-boot.js |
| tellBars | 37436 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37446 | 7 | — | 0580-boot.js |
| addKeyHint | 37454 | 4 | — | 0580-boot.js |
| syncKeyHints | 37458 | 6 | — | 0580-boot.js |
| fitKeyHints | 37466 | 13 | — | 0580-boot.js |
| applyTheme | 37480 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37511 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37535 | 19 | — | 0580-boot.js |
| chooseLanguage | 37557 | 5 | — | 0580-boot.js |
| langAutoLabel | 37563 | 5 | — | 0580-boot.js |
| langAutoNote | 37568 | 1 | — | 0580-boot.js |
| setLanguage | 37569 | 25 | — | 0580-boot.js |
| boot | 37618 | 29 | — | 0580-boot.js |
| startupMark | 37652 | 8 | — | 0580-boot.js |
| startEngine | 37660 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
