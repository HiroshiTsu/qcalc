# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,842、ページの関数の一番上の関数 1,774、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24470 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32551 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31562 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25887 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5641 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24214 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33443 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27335 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29368 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14553 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36280 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17916 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26545 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23299 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9561 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20605 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34580 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22292 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21377 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18139 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23091 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11994 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31160 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27707 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18703 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34277 | 146 | tools | 0480-tools-1.js |
| revShells | 17395 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17659 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4975 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15257 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12163 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29605 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11303 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27888 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8677 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28001 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31434 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13305 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38469 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5570 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5570 | 3 | 2 | commit, commitWork |
| skinTip | 38534 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5570 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12652 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13305 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37172 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 46 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3551 | 11 | 1 | startEngine |
| ansNos | 1683 | 10 | 1 | setAnsNos |
| PRO | 1228 | 6 | 1 | proChanged |
| keysFolded | 2387 | 6 | 1 | foldKeys |
| rpnKeys | 2298 | 5 | 1 | buildKeypad |
| dualKeys | 2343 | 5 | 1 | applyDualKeys |
| histTouching | 1866 | 4 | 1 | histTouchEnd |
| digitsSeen | 28790 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36686 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5570 | 2 | 1 | commitWork |
| flashTimer | 5935 | 2 | 1 | flashRecorded |
| iRad | 15663 | 2 | 1 | computeCurveSolid |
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
| formatProblem | 1179 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1229 | 8 | — | 0060-pro.js |
| proOffered | 1237 | 1 | — | 0060-pro.js |
| hasPro | 1238 | 1 | — | 0060-pro.js |
| proGate | 1309 | 6 | — | 0060-pro.js |
| maxPrecision | 1315 | 1 | — | 0060-pro.js |
| try3dLeft | 1325 | 4 | — | 0060-pro.js |
| can3d | 1329 | 1 | — | 0060-pro.js |
| may3d | 1331 | 1 | — | 0060-pro.js |
| open3dOk | 1333 | 6 | — | 0060-pro.js |
| startTry3d | 1339 | 6 | — | 0060-pro.js |
| endTry3d | 1346 | 7 | — | 0060-pro.js |
| showTry3d | 1353 | 1 | — | 0060-pro.js |
| trycadLeft | 1358 | 1 | — | 0060-pro.js |
| trycadMark | 1362 | 1 | — | 0060-pro.js |
| trycadWasOn | 1363 | 1 | — | 0060-pro.js |
| cadOk | 1364 | 12 | — | 0060-pro.js |
| endTrycad | 1376 | 6 | — | 0060-pro.js |
| left3d | 1384 | 6 | — | 0060-pro.js |
| reviewApi | 1414 | 4 | — | 0060-pro.js |
| reviewRec | 1418 | 1 | — | 0060-pro.js |
| installTime | 1426 | 6 | — | 0060-pro.js |
| reviewWhy | 1433 | 22 | — | 0060-pro.js |
| reviewMoment | 1456 | 6 | — | 0060-pro.js |
| askReview | 1462 | 6 | — | 0060-pro.js |
| reviewNote | 1468 | 1 | — | 0060-pro.js |
| noteUse | 1474 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1479 | 9 | — | 0060-pro.js |
| reviewDone | 1489 | 7 | — | 0060-pro.js |
| decimalsOnly | 1503 | 1 | — | 0060-pro.js |
| optsFor | 1504 | 4 | — | 0060-pro.js |
| addNotes | 1511 | 4 | — | 0060-pro.js |
| exactBeside | 1518 | 4 | — | 0060-pro.js |
| plainerForms | 1522 | 18 | — | 0060-pro.js |
| engineOpts | 1540 | 7 | — | 0060-pro.js |
| timeLimit | 1570 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1588 | 14 | — | 0070-history.js |
| histLineCheck | 1630 | 16 | — | 0070-history.js |
| validAnsNo | 1646 | 1 | — | 0070-history.js |
| histNoOf | 1664 | 1 | — | 0070-history.js |
| numberLines | 1667 | 6 | histNo | 0070-history.js |
| ansSkip | 1682 | 1 | — | 0070-history.js |
| setAnsNos | 1691 | 4 | ansNos | 0070-history.js |
| ansOf | 1697 | 13 | — | 0070-history.js |
| ansFollowHistory | 1712 | 9 | — | 0070-history.js |
| ansOfNow | 1722 | 7 | — | 0070-history.js |
| keepAsAns | 1731 | 15 | — | 0070-history.js |
| ansAgain | 1746 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1769 | 6 | — | 0070-history.js |
| ansNowAt | 1776 | 6 | — | 0070-history.js |
| toAsk | 1797 | 1 | — | 0070-history.js |
| askUses | 1798 | 16 | — | 0070-history.js |
| saveHistoryNow | 1815 | 1 | — | 0070-history.js |
| trimHistory | 1818 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1877 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1883 | 1 | — | 0080-elements-1.js |
| histUser | 1884 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1885 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1911 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1926 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1937 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1959 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1965 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1984 | 1 | — | 0080-elements-1.js |
| pinchApply | 1987 | 9 | — | 0080-elements-1.js |
| freezeLong | 2000 | 9 | — | 0080-elements-1.js |
| thawLong | 2009 | 1 | — | 0080-elements-1.js |
| bindPinch | 2010 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2120 | 1 | — | 0080-elements-1.js |
| makeKey | 2159 | 46 | — | 0080-elements-1.js |
| bindPress | 2208 | 25 | — | 0080-elements-1.js |
| openVarPop | 2236 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2248 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2254 | 1 | — | 0080-elements-1.js |
| symPage | 2258 | 23 | — | 0080-elements-1.js |
| symFields | 2282 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2299 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2345 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2368 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2369 | 12 | — | 0080-elements-1.js |
| foldKeys | 2388 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2404 | 35 | — | 0080-elements-1.js |
| setPage | 2439 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2452 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2465 | 9 | — | 0080-elements-1.js |
| progOn | 2485 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2486 | 4 | — | 0080-elements-1.js |
| progType | 2491 | 7 | — | 0080-elements-1.js |
| progInt | 2499 | 5 | — | 0080-elements-1.js |
| progParts | 2504 | 11 | — | 0080-elements-1.js |
| progBand | 2516 | 10 | progEl | 0080-elements-1.js |
| progSave | 2526 | 1 | — | 0080-elements-1.js |
| rpnClean | 2542 | 10 | — | 0080-elements-1.js |
| rpnItem | 2553 | 8 | — | 0080-elements-1.js |
| rpnLine | 2562 | 1 | — | 0080-elements-1.js |
| rpnFill | 2564 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2571 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2578 | 1 | — | 0080-elements-1.js |
| rpnSave | 2580 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2581 | 1 | — | 0080-elements-1.js |
| rpnKey | 2585 | 7 | — | 0080-elements-1.js |
| rpnArg | 2595 | 14 | — | 0080-elements-1.js |
| rpnWork | 2612 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2622 | 1 | — | 0080-elements-1.js |
| rpnTake | 2623 | 16 | — | 0080-elements-1.js |
| rpnOp | 2639 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2664 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2675 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2686 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2692 | 7 | — | 0080-elements-1.js |
| rpnShown | 2703 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2716 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2745 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2748 | 6 | — | 0080-elements-1.js |
| progRefresh | 2755 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2760 | 37 | — | 0080-elements-1.js |
| offerUndo | 2806 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2811 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2829 | 6 | — | 0080-elements-1.js |
| nfOpts | 2839 | 1 | — | 0080-elements-1.js |
| tgt | 2843 | 1 | — | 0080-elements-1.js |
| boxed | 2843 | 1 | — | 0080-elements-1.js |
| targetChanged | 2846 | 1 | — | 0080-elements-1.js |
| boxSelected | 2848 | 1 | — | 0080-elements-1.js |
| insert | 2851 | 34 | — | 0080-elements-1.js |
| naturalKey | 2890 | 17 | — | 0080-elements-1.js |
| naturalMove | 2909 | 11 | — | 0080-elements-1.js |
| mlOn | 2928 | 1 | — | 0080-elements-1.js |
| mlSetup | 2939 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2970 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2972 | 1 | — | 0080-elements-1.js |
| mlFromField | 2976 | 22 | — | 0080-elements-1.js |
| mlPlain | 2998 | 5 | — | 0080-elements-1.js |
| mlChanged | 3005 | 9 | — | 0080-elements-1.js |
| mlText | 3014 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3015 | 2 | — | 0080-elements-1.js |
| mlWords | 3018 | 5 | — | 0080-elements-1.js |
| mlInsert | 3024 | 14 | — | 0080-elements-1.js |
| mlAction | 3039 | 8 | — | 0080-elements-1.js |
| action | 3047 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3137 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3256 | 14 | — | 0080-elements-1.js |
| autosize | 3270 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3292 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3299 | 15 | — | 0080-elements-1.js |
| revealX | 3314 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3337 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3372 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3373 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3409 | 1 | — | 0086-key-modes.js |
| kmParen | 3411 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3417 | 5 | — | 0086-key-modes.js |
| kmBuild | 3422 | 12 | — | 0086-key-modes.js |
| kmTitle | 3434 | 1 | — | 0086-key-modes.js |
| kmChoose | 3435 | 5 | — | 0086-key-modes.js |
| kmSet | 3440 | 4 | — | 0086-key-modes.js |
| kmSync | 3445 | 22 | — | 0086-key-modes.js |
| kmLeave | 3468 | 1 | — | 0086-key-modes.js |
| focusExpr | 3469 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3483 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3502 | 9 | — | 0090-elements-2.js |
| givenExpr | 3518 | 23 | — | 0090-elements-2.js |
| normalizeField | 3541 | 7 | — | 0090-elements-2.js |
| noteField | 3558 | 9 | — | 0090-elements-2.js |
| stepField | 3567 | 13 | — | 0090-elements-2.js |
| syncTyping | 3582 | 1 | — | 0090-elements-2.js |
| exprChanged | 3583 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3604 | 1 | — | 0090-elements-2.js |
| asRead | 3605 | 1 | — | 0090-elements-2.js |
| treeProblem | 3607 | 23 | — | 0090-elements-2.js |
| isOpen | 3631 | 1 | — | 0090-elements-2.js |
| updateMathView | 3635 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3668 | 9 | — | 0090-elements-2.js |
| mathMarks | 3680 | 9 | — | 0090-elements-2.js |
| naturalSource | 3693 | 8 | — | 0090-elements-2.js |
| revealAt | 3701 | 10 | — | 0090-elements-2.js |
| revealIn | 3712 | 5 | — | 0090-elements-2.js |
| inputNotes | 3762 | 70 | — | 0090-elements-2.js |
| withNotes | 3834 | 10 | — | 0090-elements-2.js |
| previewFor | 3846 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3871 | 9 | — | 0090-elements-2.js |
| previewRefs | 3883 | 9 | — | 0090-elements-2.js |
| runPreview | 3892 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3929 | 16 | — | 0090-elements-2.js |
| resultOf | 3947 | 1 | — | 0090-elements-2.js |
| shownText | 3948 | 6 | — | 0090-elements-2.js |
| displayResult | 3954 | 6 | — | 0090-elements-2.js |
| copyResultText | 3962 | 5 | — | 0090-elements-2.js |
| latexOf | 3970 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4004 | 20 | — | 0090-elements-2.js |
| ungroupText | 4026 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4032 | 4 | — | 0090-elements-2.js |
| resultText | 4036 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4047 | 40 | — | 0090-elements-2.js |
| supText | 4100 | 1 | — | 0090-elements-2.js |
| topApprox | 4102 | 13 | — | 0090-elements-2.js |
| resultLines | 4116 | 7 | — | 0090-elements-2.js |
| hasUnits | 4124 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4130 | 7 | — | 0090-elements-2.js |
| numberNodes | 4140 | 41 | — | 0090-elements-2.js |
| plainInto | 4182 | 14 | — | 0090-elements-2.js |
| groupText | 4202 | 14 | — | 0090-elements-2.js |
| mathWords | 4220 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4284 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4315 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4352 | 7 | — | 0090-elements-2.js |
| showResult | 4359 | 20 | — | 0090-elements-2.js |
| showReply | 4379 | 1 | — | 0090-elements-2.js |
| fitLines | 4382 | 33 | — | 0090-elements-2.js |
| isMathWord | 4418 | 1 | — | 0090-elements-2.js |
| mathResult | 4421 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4632 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4633 | 6 | — | 0090-elements-2.js |
| argName | 4719 | 8 | — | 0090-elements-2.js |
| argNames | 4727 | 1 | — | 0090-elements-2.js |
| kindText | 4728 | 7 | — | 0090-elements-2.js |
| localMessage | 4737 | 16 | — | 0090-elements-2.js |
| sayable | 4761 | 1 | — | 0090-elements-2.js |
| POLE | 4762 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4763 | 1 | — | 0090-elements-2.js |
| typedCall | 4765 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4769 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4780 | 1 | — | 0100-giac-1.js |
| casKind | 4784 | 4 | — | 0100-giac-1.js |
| lateReply | 4788 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4790 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4803 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4804 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4814 | 7 | — | 0100-giac-1.js |
| casHint | 4822 | 13 | — | 0100-giac-1.js |
| casLoad | 4838 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4842 | 9 | — | 0100-giac-1.js |
| casFailText | 4853 | 1 | — | 0100-giac-1.js |
| casPlain | 4860 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4861 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4866 | 6 | — | 0100-giac-1.js |
| casChecks | 4875 | 1 | — | 0100-giac-1.js |
| casSame | 4876 | 1 | — | 0100-giac-1.js |
| casClose | 4876 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4877 | 1 | — | 0100-giac-1.js |
| casCheck | 4877 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4884 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4914 | 21 | — | 0100-giac-1.js |
| casAngled | 4940 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4946 | 16 | — | 0100-giac-1.js |
| casSigned | 4965 | 9 | — | 0100-giac-1.js |
| casTry | 4975 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5123 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5146 | 64 | — | 0100-giac-1.js |
| whyNone | 5211 | 6 | — | 0100-giac-1.js |
| topArgs | 5218 | 10 | — | 0100-giac-1.js |
| orderNote | 5230 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5233 | 1 | — | 0100-giac-1.js |
| engineForm | 5234 | 1 | — | 0100-giac-1.js |
| exactAgain | 5245 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5256 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5294 | 15 | — | 0100-giac-1.js |
| quantityName | 5309 | 1 | — | 0100-giac-1.js |
| dimText | 5311 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5323 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5333 | 11 | — | 0100-giac-1.js |
| targetOf | 5344 | 13 | — | 0100-giac-1.js |
| dimSum | 5358 | 1 | — | 0100-giac-1.js |
| powersOf | 5359 | 1 | — | 0100-giac-1.js |
| sourceOf | 5361 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5380 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5381 | 1 | — | 0100-giac-1.js |
| otherKind | 5382 | 1 | — | 0100-giac-1.js |
| nearKind | 5385 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5423 | 25 | — | 0100-giac-1.js |
| showPreview | 5456 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5468 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5469 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5470 | 36 | — | 0100-giac-1.js |
| inchHint | 5509 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5523 | 1 | — | 0100-giac-1.js |
| symbolNote | 5526 | 21 | — | 0100-giac-1.js |
| inNote | 5548 | 4 | — | 0100-giac-1.js |
| inchNote | 5552 | 10 | — | 0100-giac-1.js |
| cutMessage | 5563 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5585 | 1 | — | 0100-giac-1.js |
| fieldStep | 5586 | 1 | — | 0100-giac-1.js |
| later | 5587 | 1 | — | 0100-giac-1.js |
| waits | 5588 | 1 | — | 0100-giac-1.js |
| commit | 5609 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5628 | 7 | — | 0100-giac-1.js |
| exactCame | 5638 | 3 | — | 0100-giac-1.js |
| commitWork | 5641 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5927 | 1 | — | 0100-giac-1.js |
| keptStale | 5928 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5932 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5936 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5946 | 12 | — | 0100-giac-1.js |
| keepLine | 5958 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5999 | 20 | — | 0100-giac-1.js |
| releaseKept | 6021 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6053 | 1 | — | 0100-giac-1.js |
| keptCut | 6060 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6111 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6136 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6164 | 16 | — | 0100-giac-1.js |
| definitionMade | 6180 | 27 | — | 0100-giac-1.js |
| setInput | 6207 | 12 | — | 0100-giac-1.js |
| hasAns | 6225 | 1 | — | 0110-giac-2.js |
| ansResolved | 6226 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6247 | 7 | — | 0110-giac-2.js |
| announce | 6279 | 7 | — | 0110-giac-2.js |
| formBoxes | 6312 | 1 | — | 0110-giac-2.js |
| cfRow | 6314 | 1 | — | 0110-giac-2.js |
| cfCol | 6315 | 1 | — | 0110-giac-2.js |
| cfOp | 6316 | 1 | — | 0110-giac-2.js |
| cfBig | 6317 | 1 | — | 0110-giac-2.js |
| cfT | 6318 | 1 | — | 0110-giac-2.js |
| cfLbl | 6319 | 1 | — | 0110-giac-2.js |
| textWidth | 6419 | 1 | — | 0110-giac-2.js |
| cfTeX | 6421 | 1 | — | 0110-giac-2.js |
| renderTeX | 6422 | 4 | — | 0110-giac-2.js |
| scanBox | 6430 | 11 | — | 0110-giac-2.js |
| boxText | 6442 | 5 | — | 0110-giac-2.js |
| asUnknown | 6450 | 5 | — | 0110-giac-2.js |
| formUnknown | 6458 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6460 | 9 | — | 0110-giac-2.js |
| formVar | 6470 | 5 | — | 0110-giac-2.js |
| formValue | 6475 | 10 | — | 0110-giac-2.js |
| eqNames | 6486 | 4 | — | 0110-giac-2.js |
| countEq | 6490 | 1 | — | 0110-giac-2.js |
| formProblems | 6492 | 36 | — | 0110-giac-2.js |
| formMissing | 6529 | 9 | — | 0110-giac-2.js |
| openForm | 6539 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6662 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6724 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6748 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6798 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6802 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6837 | 7 | — | 0110-giac-2.js |
| showCellPos | 6844 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6849 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6878 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6888 | 1 | — | 0110-giac-2.js |
| buildEquations | 6889 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6923 | 2 | — | 0110-giac-2.js |
| removeEquation | 6925 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6936 | 6 | — | 0110-giac-2.js |
| eqSide | 6943 | 5 | — | 0110-giac-2.js |
| solveExpr | 6948 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6962 | 4 | — | 0110-giac-2.js |
| closeForm | 6966 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6978 | 4 | — | 0110-giac-2.js |
| focusBox | 6985 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6994 | 11 | — | 0110-giac-2.js |
| formEnter | 7008 | 17 | — | 0110-giac-2.js |
| formChanged | 7025 | 68 | — | 0110-giac-2.js |
| revealResult | 7097 | 14 | — | 0110-giac-2.js |
| formInsert | 7112 | 17 | — | 0110-giac-2.js |
| formCalculate | 7129 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7162 | 8 | — | 0110-giac-2.js |
| formRestore | 7170 | 8 | — | 0110-giac-2.js |
| formRemember | 7179 | 19 | — | 0110-giac-2.js |
| keepDraft | 7201 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7206 | 5 | — | 0110-giac-2.js |
| formStep | 7212 | 14 | — | 0110-giac-2.js |
| formClear | 7226 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7237 | 23 | — | 0110-giac-2.js |
| matrixCells | 7261 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7271 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7284 | 8 | — | 0110-giac-2.js |
| tableIn | 7301 | 18 | — | 0110-giac-2.js |
| splitRow | 7319 | 1 | — | 0110-giac-2.js |
| pasteValue | 7326 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7334 | 10 | — | 0110-giac-2.js |
| pastedValues | 7345 | 7 | — | 0110-giac-2.js |
| pastedCells | 7353 | 8 | — | 0110-giac-2.js |
| pasteText | 7363 | 6 | — | 0110-giac-2.js |
| clipApi | 7372 | 1 | — | 0110-giac-2.js |
| clipShow | 7375 | 4 | — | 0110-giac-2.js |
| clipLook | 7379 | 8 | — | 0110-giac-2.js |
| clipPaste | 7387 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7400 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7469 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7478 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7507 | 27 | — | 0110-giac-2.js |
| parseBlock | 7535 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7549 | 21 | — | 0110-giac-2.js |
| formPaste | 7570 | 28 | — | 0110-giac-2.js |
| splitTop | 7600 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7611 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7654 | 9 | — | 0110-giac-2.js |
| hasX | 7669 | 1 | — | 0110-giac-2.js |
| r6 | 7670 | 1 | — | 0110-giac-2.js |
| eqVars | 7671 | 4 | — | 0110-giac-2.js |
| formGraphable | 7675 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7695 | 12 | — | 0110-giac-2.js |
| around | 7707 | 1 | — | 0110-giac-2.js |
| pairText | 7708 | 1 | — | 0110-giac-2.js |
| formGraph | 7709 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7793 | 11 | — | 0120-giac-3.js |
| plotSystem | 7805 | 15 | — | 0120-giac-3.js |
| matrixRows | 7831 | 15 | — | 0120-giac-3.js |
| graphRoute | 7846 | 39 | — | 0120-giac-3.js |
| graphOf | 7885 | 23 | — | 0120-giac-3.js |
| graphLabel | 7909 | 2 | — | 0120-giac-3.js |
| plottable | 7916 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7925 | 1 | — | 0120-giac-3.js |
| beforeClose | 7927 | 4 | — | 0120-giac-3.js |
| selectBox | 7933 | 17 | — | 0120-giac-3.js |
| firstPart | 7952 | 1 | — | 0120-giac-3.js |
| referenceParts | 7966 | 1 | — | 0120-giac-3.js |
| referenceText | 7967 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7968 | 1 | — | 0120-giac-3.js |
| lineRefs | 7970 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7971 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7998 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8020 | 1 | — | 0120-giac-3.js |
| refsPut | 8022 | 22 | — | 0120-giac-3.js |
| putAns | 8048 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8059 | 1 | — | 0120-giac-3.js |
| isOwnName | 8070 | 1 | — | 0120-giac-3.js |
| ansApart | 8071 | 1 | — | 0120-giac-3.js |
| ansFixed | 8072 | 12 | — | 0120-giac-3.js |
| ansNot | 8084 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8098 | 1 | — | 0120-giac-3.js |
| hasConstant | 8131 | 4 | — | 0120-giac-3.js |
| rowValue | 8136 | 9 | — | 0120-giac-3.js |
| insertText | 8149 | 1 | — | 0120-giac-3.js |
| wrapValue | 8150 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8153 | 7 | — | 0120-giac-3.js |
| roundHowText | 8161 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8167 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8173 | 1 | — | 0120-giac-3.js |
| sureZeros | 8178 | 5 | — | 0120-giac-3.js |
| farFrom | 8184 | 8 | — | 0120-giac-3.js |
| halfUlp | 8193 | 1 | — | 0120-giac-3.js |
| keptValue | 8201 | 10 | — | 0120-giac-3.js |
| applyUnc | 8213 | 1 | — | 0120-giac-3.js |
| settlePM | 8218 | 1 | — | 0120-giac-3.js |
| settleUnc | 8223 | 23 | — | 0120-giac-3.js |
| pmRight | 8263 | 1 | — | 0120-giac-3.js |
| lossKind | 8264 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8279 | 1 | — | 0120-giac-3.js |
| lossFound | 8283 | 18 | — | 0120-giac-3.js |
| settleLoss | 8303 | 35 | — | 0120-giac-3.js |
| lossPreview | 8340 | 6 | — | 0120-giac-3.js |
| decParts | 8348 | 1 | — | 0120-giac-3.js |
| sigDigits | 8350 | 1 | — | 0120-giac-3.js |
| roundSig | 8352 | 1 | — | 0120-giac-3.js |
| decAgree | 8354 | 1 | — | 0120-giac-3.js |
| curPrecision | 8356 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8360 | 1 | — | 0120-giac-3.js |
| ansBack | 8376 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8394 | 1 | — | 0120-giac-3.js |
| bigGet | 8400 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8403 | 1 | — | 0120-giac-3.js |
| bigTried | 8404 | 1 | — | 0120-giac-3.js |
| hpGet | 8405 | 1 | — | 0120-giac-3.js |
| selUnc | 8409 | 5 | — | 0120-giac-3.js |
| lineUsable | 8415 | 1 | — | 0120-giac-3.js |
| refApprox | 8417 | 7 | — | 0120-giac-3.js |
| refineRefs | 8428 | 36 | — | 0120-giac-3.js |
| askExact | 8472 | 6 | — | 0120-giac-3.js |
| askValue | 8478 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8487 | 12 | — | 0120-giac-3.js |
| knowSure | 8501 | 26 | — | 0120-giac-3.js |
| sureRefs | 8528 | 6 | — | 0120-giac-3.js |
| lineAgain | 8539 | 1 | — | 0120-giac-3.js |
| ungrouped | 8540 | 1 | — | 0120-giac-3.js |
| bigExact | 8541 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8582 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8594 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8600 | 4 | — | 0120-giac-3.js |
| insertResult | 8605 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8644 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8653 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8655 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8661 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8662 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8670 | 1 | — | 0120-giac-3.js |
| renderHistory | 8678 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8717 | 4 | — | 0120-giac-3.js |
| drawOlder | 8721 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8736 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8740 | 12 | — | 0120-giac-3.js |
| historyItem | 8753 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8816 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8842 | 16 | — | 0120-giac-3.js |
| oneItems | 8865 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8866 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8867 | 11 | — | 0120-giac-3.js |
| oneLines | 8878 | 14 | — | 0120-giac-3.js |
| edgeFade | 8894 | 6 | — | 0120-giac-3.js |
| fadeSel | 8904 | 1 | — | 0120-giac-3.js |
| fadesIn | 8905 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8918 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8930 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8961 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9013 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9014 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9022 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9057 | 1 | — | 0120-giac-3.js |
| historyMenu | 9058 | 93 | — | 0120-giac-3.js |
| functionOfX | 9154 | 8 | — | 0120-giac-3.js |
| outerParens | 9163 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9182 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9241 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9251 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9261 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9274 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9279 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9291 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9293 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9306 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9309 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9329 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9335 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9336 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9343 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9373 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9374 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9378 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9396 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9514 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9561 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9752 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9814 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9849 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9870 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10984 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10998 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11001 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11007 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11008 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11025 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11029 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11030 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11042 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11052 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11114 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11154 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11287 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11329 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11336 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11337 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11349 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11350 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11351 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11352 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11358 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11384 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11398 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11405 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11421 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11489 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11531 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11540 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11549 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11558 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11568 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11584 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11592 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11598 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11614 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11619 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11631 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11632 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11634 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11637 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11643 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11656 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11657 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11659 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11666 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11684 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11695 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11700 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11714 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11730 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11737 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11745 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11746 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11795 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11797 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11844 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11862 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11870 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11891 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11892 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11905 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11921 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11955 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11969 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11976 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11977 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11989 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11994 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12155 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12165 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12183 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12192 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12213 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12219 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12240 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12246 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12256 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12271 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12303 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12308 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12347 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12377 | 4 | — | 0150-a-line-of-the.js |
| layers | 12381 | 17 | — | 0150-a-line-of-the.js |
| panel | 12400 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12445 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12520 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12528 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12545 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12596 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12626 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12653 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12658 | 14 | — | 0160-examples.js |
| runStarter | 12672 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12682 | 1 | — | 0160-examples.js |
| useExample | 12824 | 4 | — | 0160-examples.js |
| openExamples | 12828 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12864 | 8 | — | 0170-catalogs.js |
| readCatalog | 12872 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12926 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12934 | 7 | — | 0170-catalogs.js |
| catName | 12982 | 1 | — | 0170-catalogs.js |
| openCatalog | 13144 | 68 | — | 0170-catalogs.js |
| localName | 13217 | 8 | — | 0170-catalogs.js |
| catalogRow | 13225 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13265 | 6 | — | 0170-catalogs.js |
| argSep | 13273 | 1 | — | 0170-catalogs.js |
| syntaxText | 13274 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13285 | 4 | — | 0170-catalogs.js |
| useItem | 13289 | 5 | — | 0170-catalogs.js |
| unitText | 13332 | 5 | — | 0170-catalogs.js |
| loadSugData | 13337 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13344 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13372 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13388 | 15 | — | 0170-catalogs.js |
| unitsIn | 13405 | 14 | — | 0170-catalogs.js |
| unitNote | 13419 | 1 | — | 0170-catalogs.js |
| conversionChips | 13447 | 13 | — | 0170-catalogs.js |
| nameChips | 13462 | 40 | — | 0170-catalogs.js |
| unitCategory | 13503 | 4 | — | 0170-catalogs.js |
| showSuggest | 13507 | 11 | — | 0170-catalogs.js |
| applySuggest | 13519 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13546 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13588 | 62 | — | 0170-catalogs.js |
| argContext | 13656 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13674 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13711 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13743 | 1 | — | 0180-plot.js |
| topParts | 13745 | 12 | — | 0180-plot.js |
| topEquals | 13758 | 9 | — | 0180-plot.js |
| polarText | 13768 | 1 | — | 0180-plot.js |
| lineItems | 13770 | 28 | — | 0180-plot.js |
| equal2dKey | 13802 | 1 | — | 0180-plot.js |
| equal2dFor | 13803 | 9 | — | 0180-plot.js |
| plotItems | 13812 | 7 | — | 0180-plot.js |
| itemDefines | 13822 | 1 | — | 0180-plot.js |
| boxKind | 13837 | 1 | — | 0180-plot.js |
| tRange | 13839 | 1 | — | 0180-plot.js |
| sampleCurve | 13841 | 28 | — | 0180-plot.js |
| marchCells | 13871 | 48 | — | 0180-plot.js |
| gridAxis | 13919 | 1 | — | 0180-plot.js |
| computeImplicit | 13921 | 50 | — | 0180-plot.js |
| implicitWindow | 13972 | 8 | — | 0180-plot.js |
| shownExpr | 13983 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13995 | 1 | — | 0190-sliders.js |
| fkLetters | 13998 | 4 | — | 0190-sliders.js |
| sliderLetters | 14002 | 10 | — | 0190-sliders.js |
| withSliders | 14013 | 4 | — | 0190-sliders.js |
| sliderOf | 14020 | 9 | — | 0190-sliders.js |
| sliderSet | 14029 | 5 | — | 0190-sliders.js |
| sliderValues | 14034 | 5 | — | 0190-sliders.js |
| sliderShown | 14039 | 1 | — | 0190-sliders.js |
| sliderBox | 14042 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14170 | 22 | — | 0190-sliders.js |
| sliderGif | 14194 | 39 | — | 0190-sliders.js |
| frameWithBand | 14234 | 12 | — | 0190-sliders.js |
| closedCurve | 14248 | 6 | — | 0190-sliders.js |
| selfCrossings | 14260 | 35 | — | 0190-sliders.js |
| crossesItself | 14295 | 40 | — | 0190-sliders.js |
| polarCover | 14344 | 42 | — | 0190-sliders.js |
| overlapShare | 14386 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14426 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14457 | 1 | — | 0190-sliders.js |
| curveValue | 14458 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14479 | 23 | — | 0190-sliders.js |
| computeCurves | 14502 | 12 | — | 0190-sliders.js |
| curvesBox | 14515 | 8 | — | 0190-sliders.js |
| drawCurves | 14523 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14543 | 10 | — | 0190-sliders.js |
| openPlot | 14553 | 213 | — | 0190-sliders.js |
| openPlotWith | 14774 | 30 | — | 0190-sliders.js |
| askEngine | 14809 | 4 | — | 0190-sliders.js |
| askNumber | 14818 | 4 | — | 0190-sliders.js |
| askText | 14824 | 1 | — | 0190-sliders.js |
| withoutC | 14828 | 8 | — | 0190-sliders.js |
| applyPending | 14837 | 45 | — | 0190-sliders.js |
| compute | 14882 | 98 | — | 0190-sliders.js |
| autoView | 14980 | 50 | — | 0190-sliders.js |
| ctlRoom | 15031 | 4 | — | 0190-sliders.js |
| withoutRoom | 15036 | 5 | — | 0190-sliders.js |
| gifRoom | 15042 | 5 | — | 0190-sliders.js |
| niceStep | 15047 | 6 | — | 0190-sliders.js |
| fmt | 15054 | 7 | — | 0190-sliders.js |
| gridValues | 15063 | 8 | — | 0190-sliders.js |
| viewOk | 15072 | 4 | — | 0190-sliders.js |
| draw | 15076 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15187 | 27 | — | 0190-sliders.js |
| shortValue | 15216 | 10 | — | 0190-sliders.js |
| zoom | 15226 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15257 | 134 | — | 0190-sliders.js |
| showPoint | 15391 | 22 | — | 0190-sliders.js |
| setItems | 15414 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15446 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15494 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15495 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15500 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15516 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15520 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15521 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15536 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15565 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15575 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15600 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15661 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15666 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15667 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15669 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15673 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15684 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15695 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15705 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15731 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15749 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15773 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15785 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15794 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15797 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15799 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15807 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15827 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15850 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15858 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15860 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15874 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15900 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15902 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15908 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15931 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15933 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15953 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15976 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15982 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15989 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16011 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16042 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16048 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16058 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16090 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16110 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16112 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16122 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16140 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16148 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16155 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16172 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16184 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16197 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16199 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16204 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16210 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16211 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16213 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16214 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16221 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16231 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16239 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16291 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16296 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16304 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16319 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16351 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16420 | 65 | — | 0230-area.js |
| syncAreaBox | 16486 | 8 | — | 0230-area.js |
| setAreaOpen | 16496 | 11 | — | 0230-area.js |
| revToggled | 16509 | 11 | — | 0230-area.js |
| revFailed | 16528 | 6 | — | 0230-area.js |
| revLit | 16534 | 1 | — | 0230-area.js |
| revTo3d | 16535 | 25 | — | 0230-area.js |
| revHint | 16562 | 13 | — | 0230-area.js |
| revReady | 16577 | 7 | — | 0230-area.js |
| buildShapes | 16588 | 27 | — | 0230-area.js |
| buildShapes2d | 16615 | 1 | — | 0230-area.js |
| drawShape2d | 16618 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16630 | 23 | — | 0230-area.js |
| areaG | 16653 | 1 | — | 0230-area.js |
| areaTyped | 16657 | 1 | — | 0230-area.js |
| areaPairChanged | 16658 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16730 | 16 | — | 0230-area.js |
| findCrossings | 16750 | 44 | — | 0230-area.js |
| crossingsOver | 16797 | 12 | — | 0230-area.js |
| niceNumber | 16811 | 14 | — | 0230-area.js |
| short | 16825 | 1 | — | 0230-area.js |
| splitRoots | 16827 | 8 | — | 0230-area.js |
| computeArea | 16838 | 12 | — | 0230-area.js |
| areaNotDrawn | 16851 | 10 | — | 0230-area.js |
| areaKey | 16862 | 4 | — | 0230-area.js |
| showAreaMode | 16866 | 7 | — | 0230-area.js |
| setAreaMode | 16873 | 11 | — | 0230-area.js |
| revealArea | 16885 | 9 | — | 0230-area.js |
| computeAreaOnly | 16895 | 95 | — | 0230-area.js |
| seriesY | 16992 | 11 | — | 0230-area.js |
| drawArea | 17003 | 88 | — | 0230-area.js |
| fmtK | 17092 | 5 | — | 0230-area.js |
| revState | 17098 | 4 | — | 0230-area.js |
| revUndoable | 17102 | 12 | — | 0230-area.js |
| revRestore | 17114 | 7 | — | 0230-area.js |
| revOpen | 17122 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17141 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17142 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17144 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17149 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17161 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17164 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17177 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17192 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17241 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17248 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17255 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17266 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17289 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17310 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17324 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17334 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17338 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17393 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17395 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17541 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17568 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17659 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17805 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17837 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17850 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17866 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17867 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17869 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17881 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17894 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17901 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17905 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17916 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18122 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18139 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18305 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18323 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18326 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18350 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18370 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18377 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18402 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18415 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18481 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18594 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18629 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18642 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18672 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18694 | 1 | — | 0260-volume.js |
| shapeTo3d | 18696 | 7 | — | 0260-volume.js |
| buildVolume3d | 18703 | 146 | — | 0260-volume.js |
| volumeAuto | 18851 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18863 | 7 | — | 0260-volume.js |
| drawSphere | 18872 | 26 | — | 0260-volume.js |
| clearVolume | 18899 | 8 | — | 0260-volume.js |
| setVolumeShade | 18909 | 15 | — | 0260-volume.js |
| solidNow | 18932 | 7 | — | 0260-volume.js |
| showSolidValues | 18939 | 17 | — | 0260-volume.js |
| solidRefresh | 18957 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18962 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18969 | 30 | — | 0260-volume.js |
| volumeSetup | 19000 | 10 | — | 0260-volume.js |
| realRegion | 19020 | 10 | — | 0260-volume.js |
| findRealRegion | 19030 | 58 | — | 0260-volume.js |
| signChanges | 19089 | 9 | — | 0260-volume.js |
| polar | 19098 | 1 | — | 0260-volume.js |
| regionExpr | 19101 | 6 | — | 0260-volume.js |
| regionNumeric | 19109 | 10 | — | 0260-volume.js |
| regionDigits | 19120 | 1 | — | 0260-volume.js |
| regionExact | 19126 | 1 | — | 0260-volume.js |
| regionIntegral | 19129 | 8 | — | 0260-volume.js |
| aboutValue | 19138 | 1 | — | 0260-volume.js |
| computeVolume | 19141 | 32 | — | 0260-volume.js |
| encOffer | 19176 | 9 | — | 0260-volume.js |
| computeSurface | 19187 | 71 | — | 0260-volume.js |
| encD | 19281 | 1 | — | 0260-volume.js |
| encGrid | 19283 | 5 | — | 0260-volume.js |
| encParts | 19289 | 22 | — | 0260-volume.js |
| encEdge | 19313 | 14 | — | 0260-volume.js |
| nearSimples | 19328 | 12 | — | 0260-volume.js |
| nearSimple | 19340 | 1 | — | 0260-volume.js |
| shiftSq | 19342 | 1 | — | 0260-volume.js |
| encValues | 19344 | 1 | — | 0260-volume.js |
| encRound | 19346 | 39 | — | 0260-volume.js |
| encRect | 19387 | 33 | — | 0260-volume.js |
| encSum | 19422 | 28 | — | 0260-volume.js |
| encNumeric | 19452 | 6 | — | 0260-volume.js |
| encText | 19459 | 12 | — | 0260-volume.js |
| encExpr | 19473 | 13 | — | 0260-volume.js |
| encIntegral | 19488 | 20 | — | 0260-volume.js |
| encRegion | 19511 | 34 | — | 0260-volume.js |
| computeEnclosed | 19546 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19636 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19637 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19650 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19662 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19683 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19685 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19785 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19858 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19875 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19875 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19877 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19885 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19900 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19908 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19914 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19949 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19959 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19971 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20055 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20061 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20070 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20149 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20151 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20160 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20185 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20216 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20282 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20302 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20315 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20326 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20327 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20333 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20391 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20392 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20392 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20393 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20394 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20395 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20396 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20433 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20447 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20448 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20454 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20478 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20487 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20522 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20529 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20532 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20539 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20557 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20564 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20592 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20599 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20604 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20605 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20795 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20808 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20858 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20866 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20882 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20916 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20934 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20935 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20942 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20948 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20960 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20965 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20980 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20999 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21020 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21070 | 10 | — | 0290-3d-plot-1.js |
| labText | 21081 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21084 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21085 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21096 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21111 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21116 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21135 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21150 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21179 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21181 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21183 | 1 | — | 0290-3d-plot-1.js |
| digits | 21185 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21195 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21199 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21206 | 29 | — | 0290-3d-plot-1.js |
| digText | 21236 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21245 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21247 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21249 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21253 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21265 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21345 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21354 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21370 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21377 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21550 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21577 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21606 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21627 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21639 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21652 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21665 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21723 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21726 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21755 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21833 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21864 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21905 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21950 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21957 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21963 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21972 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21977 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21983 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21984 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21985 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21989 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21990 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21991 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21999 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22051 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22075 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22132 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22162 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22195 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22219 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22226 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22285 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22292 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22503 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22522 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22565 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22568 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22569 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22571 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22575 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22581 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22696 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22745 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22765 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22900 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22913 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22970 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23091 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23256 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23299 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23500 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23521 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23523 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23534 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23553 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23584 | 1 | — | 0310-3d-plot-3.js |
| pp | 23586 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23589 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23596 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23606 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23613 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23651 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23691 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23699 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23706 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23736 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23738 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23745 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23762 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23776 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23851 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23966 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24036 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24065 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24118 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24143 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24202 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24214 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24466 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24470 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25257 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25270 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25291 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25322 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25542 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25543 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25545 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25554 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25555 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25557 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25560 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25561 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25567 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25578 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25579 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25592 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25625 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25639 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25659 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25682 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25706 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25726 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25743 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25748 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25754 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25768 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25769 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25786 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25812 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25823 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25847 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25860 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25887 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26430 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26436 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26438 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26457 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26515 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26519 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26525 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26533 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26545 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26750 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26812 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26815 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26818 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26819 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26820 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26846 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26853 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26865 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26874 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26894 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26917 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26923 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26927 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26946 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26984 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27028 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27062 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27064 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27065 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27071 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27073 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27085 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27098 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27110 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27121 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27140 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27153 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27175 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27182 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27194 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27199 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27244 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27272 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27287 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27335 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27558 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27583 | 14 | — | 0380-user-definitions.js |
| noteNames | 27598 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27617 | 8 | — | 0380-user-definitions.js |
| noArgument | 27626 | 1 | — | 0380-user-definitions.js |
| savedForm | 27628 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27633 | 30 | — | 0380-user-definitions.js |
| renameDef | 27667 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27678 | 5 | — | 0380-user-definitions.js |
| defsNow | 27684 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27690 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27706 | 1 | — | 0380-user-definitions.js |
| openDefs | 27707 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27862 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27870 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27889 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27917 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27927 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27928 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27937 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27948 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27958 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28002 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28023 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28035 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28048 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28061 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28062 | 28 | — | 0400-history-search-selection.js |
| selKey | 28095 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28096 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28120 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28145 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28153 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28182 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28190 | 12 | — | 0400-history-search-selection.js |
| selMore | 28202 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28275 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28280 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28292 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28293 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28309 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28318 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28348 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28362 | 7 | — | 0410-memory-keys.js |
| showMemory | 28369 | 10 | — | 0410-memory-keys.js |
| memOp | 28385 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28404 | 1 | — | 0410-memory-keys.js |
| memRecall | 28413 | 3 | — | 0410-memory-keys.js |
| memAdd | 28418 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28488 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28494 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28511 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28516 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28533 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28543 | 5 | — | 0420-what-is-new.js |
| CARDS | 28550 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28558 | 5 | — | 0420-what-is-new.js |
| closeNews | 28565 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28566 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28610 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28633 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28634 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28637 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28648 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28650 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28679 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28689 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28694 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28703 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28753 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28755 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28771 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28781 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28791 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28799 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28801 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28822 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28844 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28862 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28871 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28888 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28891 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28897 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28906 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28916 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28927 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28952 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28956 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28963 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28984 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28985 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28999 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29005 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29011 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29026 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29130 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29137 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29165 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29171 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29180 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29187 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29194 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29196 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29202 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29207 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29212 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29213 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29214 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29223 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29228 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29239 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29246 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29270 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29273 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29290 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29321 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29328 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29331 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29334 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29338 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29349 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29368 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29590 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29608 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29610 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29618 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29622 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29629 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29638 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29645 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29652 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29680 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29681 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29685 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29697 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29711 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29773 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29806 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29893 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29906 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29943 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29945 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29947 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29950 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29957 | 1 | — | 0440-everyday-calculations.js |
| grown | 29960 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29962 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30041 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30043 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30082 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30089 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30091 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30092 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30094 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30094 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30096 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30098 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30101 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30105 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30105 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30107 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30108 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30109 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30111 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30113 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30126 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30130 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30131 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30135 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30194 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30204 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30214 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30312 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30386 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30435 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30512 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30556 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30566 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30626 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30633 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30635 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30655 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30656 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30657 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30659 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30662 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30663 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30709 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30724 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30728 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30734 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30740 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30787 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30803 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30805 | 5 | — | 0460-statistics-1.js |
| statNum | 30811 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30826 | 5 | — | 0460-statistics-1.js |
| statVal | 30835 | 4 | — | 0460-statistics-1.js |
| statPlain | 30847 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30858 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30870 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30882 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30895 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30902 | 4 | — | 0460-statistics-1.js |
| statMedian | 30912 | 1 | — | 0460-statistics-1.js |
| statSum | 30916 | 5 | — | 0460-statistics-1.js |
| statOne | 30922 | 17 | — | 0460-statistics-1.js |
| allSame | 30942 | 1 | — | 0460-statistics-1.js |
| statLine | 30945 | 17 | — | 0460-statistics-1.js |
| statR2 | 30964 | 10 | — | 0460-statistics-1.js |
| statModels | 30975 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31092 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31106 | 1 | — | 0460-statistics-1.js |
| notePut | 31107 | 1 | — | 0460-statistics-1.js |
| noteSum | 31108 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31109 | 21 | — | 0460-statistics-1.js |
| slipKey | 31158 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31160 | 155 | — | 0460-statistics-1.js |
| importDecode | 31330 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31348 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31369 | 7 | — | 0460-statistics-1.js |
| importParse | 31377 | 33 | — | 0460-statistics-1.js |
| importFailText | 31410 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31421 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31436 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31512 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31536 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31542 | 2 | — | 0460-statistics-1.js |
| noteWord | 31546 | 1 | — | 0460-statistics-1.js |
| noteUses | 31548 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31562 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32256 | 9 | — | 0470-statistics-2.js |
| DISTS | 32266 | 7 | — | 0470-statistics-2.js |
| distCheck | 32275 | 7 | — | 0470-statistics-2.js |
| distPdf | 32283 | 14 | — | 0470-statistics-2.js |
| distMoments | 32318 | 7 | — | 0470-statistics-2.js |
| distRange | 32325 | 8 | — | 0470-statistics-2.js |
| distExpr | 32339 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32356 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32399 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32427 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32443 | 8 | — | 0470-statistics-2.js |
| tickNum | 32451 | 1 | — | 0470-statistics-2.js |
| binStep | 32455 | 10 | — | 0470-statistics-2.js |
| statPoly | 32466 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32487 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32489 | 1 | — | 0470-statistics-2.js |
| statsNow | 32495 | 1 | — | 0470-statistics-2.js |
| statsWith | 32502 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32514 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32537 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32551 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33301 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33305 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33306 | 1 | — | 0470-statistics-2.js |
| unitKind | 33317 | 1 | — | 0470-statistics-2.js |
| convUnits | 33320 | 1 | — | 0470-statistics-2.js |
| unitShort | 33322 | 1 | — | 0470-statistics-2.js |
| unitName | 33324 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33326 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33327 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33329 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33331 | 4 | — | 0470-statistics-2.js |
| plainText | 33341 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33343 | 6 | — | 0470-statistics-2.js |
| currencySign | 33350 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33355 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33357 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33360 | 1 | — | 0470-statistics-2.js |
| unitParts | 33362 | 12 | — | 0470-statistics-2.js |
| unitFind | 33375 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33389 | 33 | — | 0470-statistics-2.js |
| openConverter | 33424 | 5 | — | 0470-statistics-2.js |
| convertPane | 33436 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33443 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33896 | 1 | — | 0480-tools-1.js |
| toolMatches | 33897 | 6 | — | 0480-tools-1.js |
| toolTexts | 33908 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33921 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33930 | 4 | — | 0480-tools-1.js |
| toolMoment | 33939 | 1 | — | 0480-tools-1.js |
| toolCopy | 33940 | 1 | — | 0480-tools-1.js |
| toolKeep | 33941 | 1 | — | 0480-tools-1.js |
| toolMemo | 33943 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33944 | 1 | — | 0480-tools-1.js |
| itApi | 33945 | 8 | — | 0480-tools-1.js |
| loadCAD | 33954 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33960 | 4 | — | 0480-tools-1.js |
| cadApi | 33964 | 12 | — | 0480-tools-1.js |
| openCAD | 33976 | 4 | — | 0480-tools-1.js |
| pickCad | 33982 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34007 | 8 | — | 0480-tools-1.js |
| cadArrived | 34015 | 26 | — | 0480-tools-1.js |
| loadAR | 34042 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34045 | 4 | — | 0480-tools-1.js |
| arApi | 34051 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34058 | 3 | — | 0480-tools-1.js |
| loadTech | 34064 | 4 | — | 0480-tools-1.js |
| jsonOf | 34068 | 1 | — | 0480-tools-1.js |
| techApi | 34069 | 23 | — | 0480-tools-1.js |
| openTech | 34092 | 3 | — | 0480-tools-1.js |
| openToolLine | 34096 | 1 | — | 0480-tools-1.js |
| itKindOf | 34101 | 17 | — | 0480-tools-1.js |
| itWork | 34118 | 4 | — | 0480-tools-1.js |
| itPreview | 34123 | 8 | — | 0480-tools-1.js |
| itCommit | 34132 | 13 | — | 0480-tools-1.js |
| updateItBand | 34148 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34164 | 3 | — | 0480-tools-1.js |
| useTool | 34167 | 11 | — | 0480-tools-1.js |
| toolRow | 34178 | 5 | — | 0480-tools-1.js |
| openTools | 34183 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34249 | 2 | — | 0480-tools-1.js |
| PV | 34252 | 23 | — | 0480-tools-1.js |
| PHYS | 34277 | 146 | — | 0480-tools-1.js |
| sigDigits | 34424 | 8 | — | 0480-tools-1.js |
| sigRound | 34436 | 16 | — | 0480-tools-1.js |
| unitShow | 34453 | 1 | — | 0480-tools-1.js |
| supNum | 34454 | 1 | — | 0480-tools-1.js |
| unitDim | 34457 | 8 | — | 0480-tools-1.js |
| closedExpr | 34468 | 1 | — | 0480-tools-1.js |
| physValue | 34469 | 16 | — | 0480-tools-1.js |
| physParse | 34486 | 6 | — | 0480-tools-1.js |
| physAsk | 34505 | 1 | — | 0480-tools-1.js |
| physGate | 34507 | 21 | — | 0480-tools-1.js |
| physSolve | 34528 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34580 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34777 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34778 | 1 | — | 0480-tools-1.js |
| prRng | 34781 | 5 | — | 0480-tools-1.js |
| prGcd | 34786 | 1 | — | 0480-tools-1.js |
| prQ | 34787 | 1 | — | 0480-tools-1.js |
| prQtext | 34788 | 1 | — | 0480-tools-1.js |
| prPoly | 34791 | 9 | — | 0480-tools-1.js |
| prMake | 34801 | 75 | — | 0480-tools-1.js |
| prSteps | 34877 | 1 | — | 0480-tools-1.js |
| prAsk | 34878 | 6 | — | 0480-tools-1.js |
| prAnswer | 34885 | 8 | — | 0480-tools-1.js |
| prParts | 34894 | 7 | — | 0480-tools-1.js |
| prJudge | 34902 | 23 | — | 0480-tools-1.js |
| prHint | 34926 | 11 | — | 0480-tools-1.js |
| prRedo | 34937 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34938 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34939 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34943 | 2 | — | 0480-tools-1.js |
| prIsIT | 34945 | 1 | — | 0480-tools-1.js |
| prSub | 34946 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34947 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34948 | 76 | — | 0480-tools-1.js |
| prAskIT | 35024 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35050 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35062 | 18 | — | 0480-tools-1.js |
| prHintIT | 35081 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35109 | 32 | — | 0480-tools-1.js |
| itGoName | 35257 | 6 | — | 0490-tools-2.js |
| itGo | 35263 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35268 | 23 | — | 0490-tools-2.js |
| openITIndex | 35291 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35305 | 13 | — | 0490-tools-2.js |
| prPrint | 35318 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35328 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35438 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35522 | 1 | — | 0490-tools-2.js |
| cardOf | 35531 | 1 | — | 0490-tools-2.js |
| levelName | 35532 | 1 | — | 0490-tools-2.js |
| openLearn | 35533 | 30 | — | 0490-tools-2.js |
| cardGraph | 35564 | 37 | — | 0490-tools-2.js |
| cardExample | 35605 | 18 | — | 0490-tools-2.js |
| cardSection | 35623 | 1 | — | 0490-tools-2.js |
| symLearned | 35640 | 1 | — | 0490-tools-2.js |
| symDictInto | 35641 | 25 | — | 0490-tools-2.js |
| symExample | 35670 | 7 | — | 0490-tools-2.js |
| symSlider | 35678 | 28 | — | 0490-tools-2.js |
| openSymCard | 35707 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35734 | 33 | — | 0490-tools-2.js |
| openCard | 35768 | 34 | — | 0490-tools-2.js |
| autoArgs | 35803 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35804 | 27 | — | 0490-tools-2.js |
| keyWhere | 35835 | 8 | — | 0490-tools-2.js |
| howShown | 35843 | 1 | — | 0490-tools-2.js |
| howGo | 35844 | 1 | — | 0490-tools-2.js |
| howRow | 35845 | 9 | — | 0490-tools-2.js |
| cardForLine | 35855 | 24 | — | 0490-tools-2.js |
| cardKeys | 35880 | 1 | — | 0490-tools-2.js |
| cardHow | 35885 | 7 | — | 0490-tools-2.js |
| lsE | 35893 | 1 | — | 0490-tools-2.js |
| lsS | 35894 | 1 | — | 0490-tools-2.js |
| ownText | 35896 | 1 | — | 0490-tools-2.js |
| lessonFill | 35907 | 10 | — | 0490-tools-2.js |
| prHow | 35919 | 1 | — | 0490-tools-2.js |
| unitSheet | 35922 | 10 | — | 0490-tools-2.js |
| newestLine | 35935 | 1 | — | 0490-tools-2.js |
| openToolId | 35936 | 1 | — | 0490-tools-2.js |
| open3dTry | 35937 | 7 | — | 0490-tools-2.js |
| needLine | 35944 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35945 | 36 | — | 0490-tools-2.js |
| openAppCard | 35981 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36000 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36005 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36013 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36025 | 8 | — | 0500-lists.js |
| openLists | 36033 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36057 | 2 | — | 0510-result-actions.js |
| copyActs | 36059 | 1 | — | 0510-result-actions.js |
| valueSheet | 36060 | 6 | — | 0510-result-actions.js |
| resultSheet | 36074 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36087 | 7 | — | 0510-result-actions.js |
| keepResult | 36102 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36280 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36488 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36531 | 1 | — | 0520-settings.js |
| updateChips | 36532 | 12 | — | 0520-settings.js |
| fitBar | 36552 | 6 | — | 0520-settings.js |
| fitEntry | 36577 | 27 | — | 0520-settings.js |
| fieldInSight | 36606 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36616 | 10 | — | 0520-settings.js |
| precisionOther | 36627 | 6 | — | 0520-settings.js |
| cycle | 36633 | 7 | — | 0520-settings.js |
| quickNow | 36644 | 1 | — | 0520-settings.js |
| quickSheet | 36645 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36667 | 6 | — | 0520-settings.js |
| saveSettings | 36678 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36696 | 5 | — | 0530-about.js |
| shareApp | 36702 | 6 | — | 0530-about.js |
| sendFeedback | 36710 | 9 | — | 0530-about.js |
| openAbout | 36719 | 51 | — | 0530-about.js |
| loadLicenses | 36771 | 10 | — | 0530-about.js |
| openLicenses | 36781 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36810 | 1 | — | 0540-pro.js |
| proPrompt | 36816 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36853 | 5 | — | 0540-pro.js |
| openTerms | 36861 | 1 | — | 0540-pro.js |
| cautionLine | 36867 | 4 | — | 0540-pro.js |
| joinSentences | 36872 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36877 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36889 | 1 | — | 0540-pro.js |
| PRO_LINE | 36891 | 24 | — | 0540-pro.js |
| PRO_INFO | 36916 | 32 | — | 0540-pro.js |
| proFeatures | 36952 | 7 | — | 0540-pro.js |
| proIco | 36982 | 6 | — | 0540-pro.js |
| freeFeatures | 36989 | 6 | — | 0540-pro.js |
| openPro | 36995 | 7 | — | 0540-pro.js |
| proStrip | 37006 | 18 | — | 0540-pro.js |
| fillPro | 37024 | 78 | — | 0540-pro.js |
| buyPro | 37102 | 4 | — | 0540-pro.js |
| restorePro | 37106 | 5 | — | 0540-pro.js |
| proChanged | 37112 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37128 | 30 | — | 0550-export.js |
| plainNumber | 37163 | 4 | — | 0550-export.js |
| clearHistImport | 37175 | 4 | histImport | 0550-export.js |
| importHistory | 37179 | 6 | histImport | 0550-export.js |
| csvContext | 37200 | 6 | — | 0550-export.js |
| readContext | 37206 | 13 | — | 0550-export.js |
| mapSnapshot | 37219 | 1 | — | 0550-export.js |
| fitFormOk | 37224 | 1 | — | 0550-export.js |
| histArith | 37225 | 1 | — | 0550-export.js |
| histValueOk | 37226 | 1 | — | 0550-export.js |
| saysExact | 37229 | 1 | — | 0550-export.js |
| keptValueOk | 37230 | 1 | — | 0550-export.js |
| histDec | 37238 | 1 | — | 0550-export.js |
| histKindCell | 37246 | 1 | — | 0550-export.js |
| histValueCell | 37254 | 1 | — | 0550-export.js |
| histSolFits | 37257 | 9 | — | 0550-export.js |
| histValueFits | 37269 | 21 | — | 0550-export.js |
| histToolFromFile | 37294 | 15 | — | 0550-export.js |
| exprForm | 37313 | 1 | — | 0550-export.js |
| histKeyExpr | 37314 | 1 | — | 0550-export.js |
| histFromComma | 37316 | 7 | — | 0550-export.js |
| histFromFile | 37327 | 6 | — | 0550-export.js |
| histExprFromFile | 37336 | 4 | — | 0550-export.js |
| histMinute | 37342 | 1 | — | 0550-export.js |
| histFileSame | 37355 | 23 | — | 0550-export.js |
| histAnswerKey | 37381 | 6 | — | 0550-export.js |
| histSameLine | 37390 | 2 | — | 0550-export.js |
| renumberRead | 37396 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37411 | 6 | — | 0550-export.js |
| parseHistoryFile | 37418 | 94 | — | 0550-export.js |
| histCsvKey | 37537 | 1 | — | 0550-export.js |
| readHistoryFile | 37546 | 85 | histPinned | 0550-export.js |
| historyFileText | 37635 | 1 | — | 0550-export.js |
| exportHistory | 37638 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37669 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37674 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37682 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37692 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37698 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37707 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37725 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37755 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37778 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37785 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37822 | 7 | — | 0570-back-pause.js |
| resetKeys | 37833 | 5 | — | 0570-back-pause.js |
| resetSheet | 37838 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37863 | 12 | — | 0570-back-pause.js |
| undoReady | 37877 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37881 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37883 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37886 | 7 | — | 0570-back-pause.js |
| resetAll | 37893 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37923 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37932 | 23 | — | 0570-back-pause.js |
| defsOf | 37955 | 1 | — | 0570-back-pause.js |
| namesGone | 37957 | 10 | — | 0570-back-pause.js |
| putBackLater | 37970 | 7 | — | 0570-back-pause.js |
| lostSheet | 37979 | 10 | — | 0570-back-pause.js |
| resetUndo | 37989 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38050 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38059 | 4 | — | 0570-back-pause.js |
| plainObj | 38063 | 1 | — | 0570-back-pause.js |
| keptInner | 38065 | 1 | — | 0570-back-pause.js |
| nameOk | 38067 | 1 | — | 0570-back-pause.js |
| textOk | 38068 | 1 | — | 0570-back-pause.js |
| defVarOk | 38069 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38070 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38073 | 2 | — | 0570-back-pause.js |
| backupValue | 38076 | 57 | — | 0570-back-pause.js |
| backupCheck | 38136 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38185 | 4 | — | 0570-back-pause.js |
| utf8Size | 38210 | 10 | — | 0570-back-pause.js |
| megabytes | 38220 | 1 | — | 0570-back-pause.js |
| groupedInt | 38221 | 1 | — | 0570-back-pause.js |
| backupOver | 38223 | 35 | — | 0570-back-pause.js |
| backupData | 38259 | 24 | — | 0570-back-pause.js |
| backupExport | 38283 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38320 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38334 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38352 | 13 | — | 0570-back-pause.js |
| backupArrived | 38366 | 7 | — | 0570-back-pause.js |
| backupSheet | 38374 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38404 | 1 | — | 0570-back-pause.js |
| defineEach | 38406 | 13 | — | 0570-back-pause.js |
| backupApply | 38419 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38470 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38471 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38504 | 3 | — | 0580-boot.js |
| activeSkin | 38507 | 1 | — | 0580-boot.js |
| skinFace | 38509 | 6 | — | 0580-boot.js |
| openSettingAt | 38516 | 8 | — | 0580-boot.js |
| openThemes | 38525 | 5 | — | 0580-boot.js |
| closeSkinTip | 38535 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38536 | 21 | skinTip | 0580-boot.js |
| tellBars | 38560 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38570 | 7 | — | 0580-boot.js |
| addKeyHint | 38578 | 4 | — | 0580-boot.js |
| syncKeyHints | 38582 | 6 | — | 0580-boot.js |
| fitKeyHints | 38590 | 13 | — | 0580-boot.js |
| applyTheme | 38604 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38635 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38660 | 19 | — | 0580-boot.js |
| chooseLanguage | 38682 | 5 | — | 0580-boot.js |
| langAutoLabel | 38688 | 5 | — | 0580-boot.js |
| langAutoNote | 38693 | 1 | — | 0580-boot.js |
| setLanguage | 38694 | 25 | — | 0580-boot.js |
| boot | 38743 | 29 | — | 0580-boot.js |
| startupMark | 38777 | 8 | — | 0580-boot.js |
| startEngine | 38785 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
