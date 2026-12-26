# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,856、ページの関数の一番上の関数 1,774、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24480 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32565 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31576 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25897 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5651 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24224 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33457 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27346 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29379 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14563 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36294 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17926 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26556 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23309 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9571 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20615 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34594 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22302 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21387 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18149 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23101 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12004 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31174 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27718 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18713 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34291 | 146 | tools | 0480-tools-1.js |
| revShells | 17405 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17669 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4977 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15267 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12173 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29616 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11313 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27899 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8687 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28012 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31448 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13315 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38483 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5580 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5580 | 3 | 2 | commit, commitWork |
| skinTip | 38548 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5580 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12662 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13315 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37186 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28801 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36700 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5580 | 2 | 1 | commitWork |
| flashTimer | 5945 | 2 | 1 | flashRecorded |
| iRad | 15673 | 2 | 1 | computeCurveSolid |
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
| inputNotes | 3762 | 72 | — | 0090-elements-2.js |
| withNotes | 3836 | 10 | — | 0090-elements-2.js |
| previewFor | 3848 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3873 | 9 | — | 0090-elements-2.js |
| previewRefs | 3885 | 9 | — | 0090-elements-2.js |
| runPreview | 3894 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3931 | 16 | — | 0090-elements-2.js |
| resultOf | 3949 | 1 | — | 0090-elements-2.js |
| shownText | 3950 | 6 | — | 0090-elements-2.js |
| displayResult | 3956 | 6 | — | 0090-elements-2.js |
| copyResultText | 3964 | 5 | — | 0090-elements-2.js |
| latexOf | 3972 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4006 | 20 | — | 0090-elements-2.js |
| ungroupText | 4028 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4034 | 4 | — | 0090-elements-2.js |
| resultText | 4038 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4049 | 40 | — | 0090-elements-2.js |
| supText | 4102 | 1 | — | 0090-elements-2.js |
| topApprox | 4104 | 13 | — | 0090-elements-2.js |
| resultLines | 4118 | 7 | — | 0090-elements-2.js |
| hasUnits | 4126 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4132 | 7 | — | 0090-elements-2.js |
| numberNodes | 4142 | 41 | — | 0090-elements-2.js |
| plainInto | 4184 | 14 | — | 0090-elements-2.js |
| groupText | 4204 | 14 | — | 0090-elements-2.js |
| mathWords | 4222 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4286 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4317 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4354 | 7 | — | 0090-elements-2.js |
| showResult | 4361 | 20 | — | 0090-elements-2.js |
| showReply | 4381 | 1 | — | 0090-elements-2.js |
| fitLines | 4384 | 33 | — | 0090-elements-2.js |
| isMathWord | 4420 | 1 | — | 0090-elements-2.js |
| mathResult | 4423 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4634 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4635 | 6 | — | 0090-elements-2.js |
| argName | 4721 | 8 | — | 0090-elements-2.js |
| argNames | 4729 | 1 | — | 0090-elements-2.js |
| kindText | 4730 | 7 | — | 0090-elements-2.js |
| localMessage | 4739 | 16 | — | 0090-elements-2.js |
| sayable | 4763 | 1 | — | 0090-elements-2.js |
| POLE | 4764 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4765 | 1 | — | 0090-elements-2.js |
| typedCall | 4767 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4771 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4782 | 1 | — | 0100-giac-1.js |
| casKind | 4786 | 4 | — | 0100-giac-1.js |
| lateReply | 4790 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4792 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4805 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4806 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4816 | 7 | — | 0100-giac-1.js |
| casHint | 4824 | 13 | — | 0100-giac-1.js |
| casLoad | 4840 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4844 | 9 | — | 0100-giac-1.js |
| casFailText | 4855 | 1 | — | 0100-giac-1.js |
| casPlain | 4862 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4863 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4868 | 6 | — | 0100-giac-1.js |
| casChecks | 4877 | 1 | — | 0100-giac-1.js |
| casSame | 4878 | 1 | — | 0100-giac-1.js |
| casClose | 4878 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4879 | 1 | — | 0100-giac-1.js |
| casCheck | 4879 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4886 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4916 | 21 | — | 0100-giac-1.js |
| casAngled | 4942 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4948 | 16 | — | 0100-giac-1.js |
| casSigned | 4967 | 9 | — | 0100-giac-1.js |
| casTry | 4977 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5125 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5148 | 64 | — | 0100-giac-1.js |
| whyNone | 5213 | 6 | — | 0100-giac-1.js |
| topArgs | 5220 | 10 | — | 0100-giac-1.js |
| orderNote | 5232 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5235 | 1 | — | 0100-giac-1.js |
| engineForm | 5236 | 1 | — | 0100-giac-1.js |
| exactAgain | 5247 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5258 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5296 | 15 | — | 0100-giac-1.js |
| quantityName | 5311 | 1 | — | 0100-giac-1.js |
| dimText | 5313 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5325 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5335 | 11 | — | 0100-giac-1.js |
| targetOf | 5346 | 21 | — | 0100-giac-1.js |
| dimSum | 5368 | 1 | — | 0100-giac-1.js |
| powersOf | 5369 | 1 | — | 0100-giac-1.js |
| sourceOf | 5371 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5390 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5391 | 1 | — | 0100-giac-1.js |
| otherKind | 5392 | 1 | — | 0100-giac-1.js |
| nearKind | 5395 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5433 | 25 | — | 0100-giac-1.js |
| showPreview | 5466 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5478 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5479 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5480 | 36 | — | 0100-giac-1.js |
| inchHint | 5519 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5533 | 1 | — | 0100-giac-1.js |
| symbolNote | 5536 | 21 | — | 0100-giac-1.js |
| inNote | 5558 | 4 | — | 0100-giac-1.js |
| inchNote | 5562 | 10 | — | 0100-giac-1.js |
| cutMessage | 5573 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5595 | 1 | — | 0100-giac-1.js |
| fieldStep | 5596 | 1 | — | 0100-giac-1.js |
| later | 5597 | 1 | — | 0100-giac-1.js |
| waits | 5598 | 1 | — | 0100-giac-1.js |
| commit | 5619 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5638 | 7 | — | 0100-giac-1.js |
| exactCame | 5648 | 3 | — | 0100-giac-1.js |
| commitWork | 5651 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5937 | 1 | — | 0100-giac-1.js |
| keptStale | 5938 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5942 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5946 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5956 | 12 | — | 0100-giac-1.js |
| keepLine | 5968 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6009 | 20 | — | 0100-giac-1.js |
| releaseKept | 6031 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6063 | 1 | — | 0100-giac-1.js |
| keptCut | 6070 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6121 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6146 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6174 | 16 | — | 0100-giac-1.js |
| definitionMade | 6190 | 27 | — | 0100-giac-1.js |
| setInput | 6217 | 12 | — | 0100-giac-1.js |
| hasAns | 6235 | 1 | — | 0110-giac-2.js |
| ansResolved | 6236 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6257 | 7 | — | 0110-giac-2.js |
| announce | 6289 | 7 | — | 0110-giac-2.js |
| formBoxes | 6322 | 1 | — | 0110-giac-2.js |
| cfRow | 6324 | 1 | — | 0110-giac-2.js |
| cfCol | 6325 | 1 | — | 0110-giac-2.js |
| cfOp | 6326 | 1 | — | 0110-giac-2.js |
| cfBig | 6327 | 1 | — | 0110-giac-2.js |
| cfT | 6328 | 1 | — | 0110-giac-2.js |
| cfLbl | 6329 | 1 | — | 0110-giac-2.js |
| textWidth | 6429 | 1 | — | 0110-giac-2.js |
| cfTeX | 6431 | 1 | — | 0110-giac-2.js |
| renderTeX | 6432 | 4 | — | 0110-giac-2.js |
| scanBox | 6440 | 11 | — | 0110-giac-2.js |
| boxText | 6452 | 5 | — | 0110-giac-2.js |
| asUnknown | 6460 | 5 | — | 0110-giac-2.js |
| formUnknown | 6468 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6470 | 9 | — | 0110-giac-2.js |
| formVar | 6480 | 5 | — | 0110-giac-2.js |
| formValue | 6485 | 10 | — | 0110-giac-2.js |
| eqNames | 6496 | 4 | — | 0110-giac-2.js |
| countEq | 6500 | 1 | — | 0110-giac-2.js |
| formProblems | 6502 | 36 | — | 0110-giac-2.js |
| formMissing | 6539 | 9 | — | 0110-giac-2.js |
| openForm | 6549 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6672 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6734 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6758 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6808 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6812 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6847 | 7 | — | 0110-giac-2.js |
| showCellPos | 6854 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6859 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6888 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6898 | 1 | — | 0110-giac-2.js |
| buildEquations | 6899 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6933 | 2 | — | 0110-giac-2.js |
| removeEquation | 6935 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6946 | 6 | — | 0110-giac-2.js |
| eqSide | 6953 | 5 | — | 0110-giac-2.js |
| solveExpr | 6958 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6972 | 4 | — | 0110-giac-2.js |
| closeForm | 6976 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6988 | 4 | — | 0110-giac-2.js |
| focusBox | 6995 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7004 | 11 | — | 0110-giac-2.js |
| formEnter | 7018 | 17 | — | 0110-giac-2.js |
| formChanged | 7035 | 68 | — | 0110-giac-2.js |
| revealResult | 7107 | 14 | — | 0110-giac-2.js |
| formInsert | 7122 | 17 | — | 0110-giac-2.js |
| formCalculate | 7139 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7172 | 8 | — | 0110-giac-2.js |
| formRestore | 7180 | 8 | — | 0110-giac-2.js |
| formRemember | 7189 | 19 | — | 0110-giac-2.js |
| keepDraft | 7211 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7216 | 5 | — | 0110-giac-2.js |
| formStep | 7222 | 14 | — | 0110-giac-2.js |
| formClear | 7236 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7247 | 23 | — | 0110-giac-2.js |
| matrixCells | 7271 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7281 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7294 | 8 | — | 0110-giac-2.js |
| tableIn | 7311 | 18 | — | 0110-giac-2.js |
| splitRow | 7329 | 1 | — | 0110-giac-2.js |
| pasteValue | 7336 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7344 | 10 | — | 0110-giac-2.js |
| pastedValues | 7355 | 7 | — | 0110-giac-2.js |
| pastedCells | 7363 | 8 | — | 0110-giac-2.js |
| pasteText | 7373 | 6 | — | 0110-giac-2.js |
| clipApi | 7382 | 1 | — | 0110-giac-2.js |
| clipShow | 7385 | 4 | — | 0110-giac-2.js |
| clipLook | 7389 | 8 | — | 0110-giac-2.js |
| clipPaste | 7397 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7410 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7479 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7488 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7517 | 27 | — | 0110-giac-2.js |
| parseBlock | 7545 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7559 | 21 | — | 0110-giac-2.js |
| formPaste | 7580 | 28 | — | 0110-giac-2.js |
| splitTop | 7610 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7621 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7664 | 9 | — | 0110-giac-2.js |
| hasX | 7679 | 1 | — | 0110-giac-2.js |
| r6 | 7680 | 1 | — | 0110-giac-2.js |
| eqVars | 7681 | 4 | — | 0110-giac-2.js |
| formGraphable | 7685 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7705 | 12 | — | 0110-giac-2.js |
| around | 7717 | 1 | — | 0110-giac-2.js |
| pairText | 7718 | 1 | — | 0110-giac-2.js |
| formGraph | 7719 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7803 | 11 | — | 0120-giac-3.js |
| plotSystem | 7815 | 15 | — | 0120-giac-3.js |
| matrixRows | 7841 | 15 | — | 0120-giac-3.js |
| graphRoute | 7856 | 39 | — | 0120-giac-3.js |
| graphOf | 7895 | 23 | — | 0120-giac-3.js |
| graphLabel | 7919 | 2 | — | 0120-giac-3.js |
| plottable | 7926 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7935 | 1 | — | 0120-giac-3.js |
| beforeClose | 7937 | 4 | — | 0120-giac-3.js |
| selectBox | 7943 | 17 | — | 0120-giac-3.js |
| firstPart | 7962 | 1 | — | 0120-giac-3.js |
| referenceParts | 7976 | 1 | — | 0120-giac-3.js |
| referenceText | 7977 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7978 | 1 | — | 0120-giac-3.js |
| lineRefs | 7980 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7981 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8008 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8030 | 1 | — | 0120-giac-3.js |
| refsPut | 8032 | 22 | — | 0120-giac-3.js |
| putAns | 8058 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8069 | 1 | — | 0120-giac-3.js |
| isOwnName | 8080 | 1 | — | 0120-giac-3.js |
| ansApart | 8081 | 1 | — | 0120-giac-3.js |
| ansFixed | 8082 | 12 | — | 0120-giac-3.js |
| ansNot | 8094 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8108 | 1 | — | 0120-giac-3.js |
| hasConstant | 8141 | 4 | — | 0120-giac-3.js |
| rowValue | 8146 | 9 | — | 0120-giac-3.js |
| insertText | 8159 | 1 | — | 0120-giac-3.js |
| wrapValue | 8160 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8163 | 7 | — | 0120-giac-3.js |
| roundHowText | 8171 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8177 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8183 | 1 | — | 0120-giac-3.js |
| sureZeros | 8188 | 5 | — | 0120-giac-3.js |
| farFrom | 8194 | 8 | — | 0120-giac-3.js |
| halfUlp | 8203 | 1 | — | 0120-giac-3.js |
| keptValue | 8211 | 10 | — | 0120-giac-3.js |
| applyUnc | 8223 | 1 | — | 0120-giac-3.js |
| settlePM | 8228 | 1 | — | 0120-giac-3.js |
| settleUnc | 8233 | 23 | — | 0120-giac-3.js |
| pmRight | 8273 | 1 | — | 0120-giac-3.js |
| lossKind | 8274 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8289 | 1 | — | 0120-giac-3.js |
| lossFound | 8293 | 18 | — | 0120-giac-3.js |
| settleLoss | 8313 | 35 | — | 0120-giac-3.js |
| lossPreview | 8350 | 6 | — | 0120-giac-3.js |
| decParts | 8358 | 1 | — | 0120-giac-3.js |
| sigDigits | 8360 | 1 | — | 0120-giac-3.js |
| roundSig | 8362 | 1 | — | 0120-giac-3.js |
| decAgree | 8364 | 1 | — | 0120-giac-3.js |
| curPrecision | 8366 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8370 | 1 | — | 0120-giac-3.js |
| ansBack | 8386 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8404 | 1 | — | 0120-giac-3.js |
| bigGet | 8410 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8413 | 1 | — | 0120-giac-3.js |
| bigTried | 8414 | 1 | — | 0120-giac-3.js |
| hpGet | 8415 | 1 | — | 0120-giac-3.js |
| selUnc | 8419 | 5 | — | 0120-giac-3.js |
| lineUsable | 8425 | 1 | — | 0120-giac-3.js |
| refApprox | 8427 | 7 | — | 0120-giac-3.js |
| refineRefs | 8438 | 36 | — | 0120-giac-3.js |
| askExact | 8482 | 6 | — | 0120-giac-3.js |
| askValue | 8488 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8497 | 12 | — | 0120-giac-3.js |
| knowSure | 8511 | 26 | — | 0120-giac-3.js |
| sureRefs | 8538 | 6 | — | 0120-giac-3.js |
| lineAgain | 8549 | 1 | — | 0120-giac-3.js |
| ungrouped | 8550 | 1 | — | 0120-giac-3.js |
| bigExact | 8551 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8592 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8604 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8610 | 4 | — | 0120-giac-3.js |
| insertResult | 8615 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8654 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8663 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8665 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8671 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8672 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8680 | 1 | — | 0120-giac-3.js |
| renderHistory | 8688 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8727 | 4 | — | 0120-giac-3.js |
| drawOlder | 8731 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8746 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8750 | 12 | — | 0120-giac-3.js |
| historyItem | 8763 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8826 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8852 | 16 | — | 0120-giac-3.js |
| oneItems | 8875 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8876 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8877 | 11 | — | 0120-giac-3.js |
| oneLines | 8888 | 14 | — | 0120-giac-3.js |
| edgeFade | 8904 | 6 | — | 0120-giac-3.js |
| fadeSel | 8914 | 1 | — | 0120-giac-3.js |
| fadesIn | 8915 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8928 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8940 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8971 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9023 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9024 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9032 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9067 | 1 | — | 0120-giac-3.js |
| historyMenu | 9068 | 93 | — | 0120-giac-3.js |
| functionOfX | 9164 | 8 | — | 0120-giac-3.js |
| outerParens | 9173 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9192 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9251 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9261 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9271 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9284 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9289 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9301 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9303 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9316 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9319 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9339 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9345 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9346 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9353 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9383 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9384 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9388 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9406 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9524 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9571 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9762 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9824 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9859 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9880 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10994 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11008 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11011 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11017 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11018 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11035 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11039 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11040 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11052 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11062 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11124 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11164 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11297 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11339 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11346 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11347 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11359 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11360 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11361 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11362 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11368 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11394 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11408 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11415 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11431 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11499 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11541 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11550 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11559 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11568 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11578 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11594 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11602 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11608 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11624 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11629 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11641 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11642 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11644 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11647 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11653 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11666 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11667 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11669 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11676 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11694 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11705 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11710 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11724 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11740 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11747 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11755 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11756 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11805 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11807 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11854 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11872 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11880 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11901 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11902 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11915 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11931 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11965 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11979 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11986 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11987 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11999 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12004 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12165 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12175 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12193 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12202 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12223 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12229 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12250 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12256 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12266 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12281 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12313 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12318 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12357 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12387 | 4 | — | 0150-a-line-of-the.js |
| layers | 12391 | 17 | — | 0150-a-line-of-the.js |
| panel | 12410 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12455 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12530 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12538 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12555 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12606 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12636 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12663 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12668 | 14 | — | 0160-examples.js |
| runStarter | 12682 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12692 | 1 | — | 0160-examples.js |
| useExample | 12834 | 4 | — | 0160-examples.js |
| openExamples | 12838 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12874 | 8 | — | 0170-catalogs.js |
| readCatalog | 12882 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12936 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12944 | 7 | — | 0170-catalogs.js |
| catName | 12992 | 1 | — | 0170-catalogs.js |
| openCatalog | 13154 | 68 | — | 0170-catalogs.js |
| localName | 13227 | 8 | — | 0170-catalogs.js |
| catalogRow | 13235 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13275 | 6 | — | 0170-catalogs.js |
| argSep | 13283 | 1 | — | 0170-catalogs.js |
| syntaxText | 13284 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13295 | 4 | — | 0170-catalogs.js |
| useItem | 13299 | 5 | — | 0170-catalogs.js |
| unitText | 13342 | 5 | — | 0170-catalogs.js |
| loadSugData | 13347 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13354 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13382 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13398 | 15 | — | 0170-catalogs.js |
| unitsIn | 13415 | 14 | — | 0170-catalogs.js |
| unitNote | 13429 | 1 | — | 0170-catalogs.js |
| conversionChips | 13457 | 13 | — | 0170-catalogs.js |
| nameChips | 13472 | 40 | — | 0170-catalogs.js |
| unitCategory | 13513 | 4 | — | 0170-catalogs.js |
| showSuggest | 13517 | 11 | — | 0170-catalogs.js |
| applySuggest | 13529 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13556 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13598 | 62 | — | 0170-catalogs.js |
| argContext | 13666 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13684 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13721 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13753 | 1 | — | 0180-plot.js |
| topParts | 13755 | 12 | — | 0180-plot.js |
| topEquals | 13768 | 9 | — | 0180-plot.js |
| polarText | 13778 | 1 | — | 0180-plot.js |
| lineItems | 13780 | 28 | — | 0180-plot.js |
| equal2dKey | 13812 | 1 | — | 0180-plot.js |
| equal2dFor | 13813 | 9 | — | 0180-plot.js |
| plotItems | 13822 | 7 | — | 0180-plot.js |
| itemDefines | 13832 | 1 | — | 0180-plot.js |
| boxKind | 13847 | 1 | — | 0180-plot.js |
| tRange | 13849 | 1 | — | 0180-plot.js |
| sampleCurve | 13851 | 28 | — | 0180-plot.js |
| marchCells | 13881 | 48 | — | 0180-plot.js |
| gridAxis | 13929 | 1 | — | 0180-plot.js |
| computeImplicit | 13931 | 50 | — | 0180-plot.js |
| implicitWindow | 13982 | 8 | — | 0180-plot.js |
| shownExpr | 13993 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14005 | 1 | — | 0190-sliders.js |
| fkLetters | 14008 | 4 | — | 0190-sliders.js |
| sliderLetters | 14012 | 10 | — | 0190-sliders.js |
| withSliders | 14023 | 4 | — | 0190-sliders.js |
| sliderOf | 14030 | 9 | — | 0190-sliders.js |
| sliderSet | 14039 | 5 | — | 0190-sliders.js |
| sliderValues | 14044 | 5 | — | 0190-sliders.js |
| sliderShown | 14049 | 1 | — | 0190-sliders.js |
| sliderBox | 14052 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14180 | 22 | — | 0190-sliders.js |
| sliderGif | 14204 | 39 | — | 0190-sliders.js |
| frameWithBand | 14244 | 12 | — | 0190-sliders.js |
| closedCurve | 14258 | 6 | — | 0190-sliders.js |
| selfCrossings | 14270 | 35 | — | 0190-sliders.js |
| crossesItself | 14305 | 40 | — | 0190-sliders.js |
| polarCover | 14354 | 42 | — | 0190-sliders.js |
| overlapShare | 14396 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14436 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14467 | 1 | — | 0190-sliders.js |
| curveValue | 14468 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14489 | 23 | — | 0190-sliders.js |
| computeCurves | 14512 | 12 | — | 0190-sliders.js |
| curvesBox | 14525 | 8 | — | 0190-sliders.js |
| drawCurves | 14533 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14553 | 10 | — | 0190-sliders.js |
| openPlot | 14563 | 213 | — | 0190-sliders.js |
| openPlotWith | 14784 | 30 | — | 0190-sliders.js |
| askEngine | 14819 | 4 | — | 0190-sliders.js |
| askNumber | 14828 | 4 | — | 0190-sliders.js |
| askText | 14834 | 1 | — | 0190-sliders.js |
| withoutC | 14838 | 8 | — | 0190-sliders.js |
| applyPending | 14847 | 45 | — | 0190-sliders.js |
| compute | 14892 | 98 | — | 0190-sliders.js |
| autoView | 14990 | 50 | — | 0190-sliders.js |
| ctlRoom | 15041 | 4 | — | 0190-sliders.js |
| withoutRoom | 15046 | 5 | — | 0190-sliders.js |
| gifRoom | 15052 | 5 | — | 0190-sliders.js |
| niceStep | 15057 | 6 | — | 0190-sliders.js |
| fmt | 15064 | 7 | — | 0190-sliders.js |
| gridValues | 15073 | 8 | — | 0190-sliders.js |
| viewOk | 15082 | 4 | — | 0190-sliders.js |
| draw | 15086 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15197 | 27 | — | 0190-sliders.js |
| shortValue | 15226 | 10 | — | 0190-sliders.js |
| zoom | 15236 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15267 | 134 | — | 0190-sliders.js |
| showPoint | 15401 | 22 | — | 0190-sliders.js |
| setItems | 15424 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15456 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15504 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15505 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15510 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15526 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15530 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15531 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15546 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15575 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15585 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15610 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15671 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15677 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15679 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15683 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15694 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15705 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15715 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15741 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15759 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15783 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15795 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15804 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15807 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15809 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15817 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15837 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15860 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15868 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15870 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15884 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15910 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15912 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15918 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15933 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15941 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15943 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15963 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15986 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15992 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15999 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16021 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16052 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16058 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16068 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16100 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16120 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16122 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16132 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16150 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16158 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16165 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16182 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16194 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16207 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16209 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16214 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16220 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16221 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16223 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16224 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16231 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16241 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16249 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16301 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16306 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16314 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16329 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16361 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16430 | 65 | — | 0230-area.js |
| syncAreaBox | 16496 | 8 | — | 0230-area.js |
| setAreaOpen | 16506 | 11 | — | 0230-area.js |
| revToggled | 16519 | 11 | — | 0230-area.js |
| revFailed | 16538 | 6 | — | 0230-area.js |
| revLit | 16544 | 1 | — | 0230-area.js |
| revTo3d | 16545 | 25 | — | 0230-area.js |
| revHint | 16572 | 13 | — | 0230-area.js |
| revReady | 16587 | 7 | — | 0230-area.js |
| buildShapes | 16598 | 27 | — | 0230-area.js |
| buildShapes2d | 16625 | 1 | — | 0230-area.js |
| drawShape2d | 16628 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16640 | 23 | — | 0230-area.js |
| areaG | 16663 | 1 | — | 0230-area.js |
| areaTyped | 16667 | 1 | — | 0230-area.js |
| areaPairChanged | 16668 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16740 | 16 | — | 0230-area.js |
| findCrossings | 16760 | 44 | — | 0230-area.js |
| crossingsOver | 16807 | 12 | — | 0230-area.js |
| niceNumber | 16821 | 14 | — | 0230-area.js |
| short | 16835 | 1 | — | 0230-area.js |
| splitRoots | 16837 | 8 | — | 0230-area.js |
| computeArea | 16848 | 12 | — | 0230-area.js |
| areaNotDrawn | 16861 | 10 | — | 0230-area.js |
| areaKey | 16872 | 4 | — | 0230-area.js |
| showAreaMode | 16876 | 7 | — | 0230-area.js |
| setAreaMode | 16883 | 11 | — | 0230-area.js |
| revealArea | 16895 | 9 | — | 0230-area.js |
| computeAreaOnly | 16905 | 95 | — | 0230-area.js |
| seriesY | 17002 | 11 | — | 0230-area.js |
| drawArea | 17013 | 88 | — | 0230-area.js |
| fmtK | 17102 | 5 | — | 0230-area.js |
| revState | 17108 | 4 | — | 0230-area.js |
| revUndoable | 17112 | 12 | — | 0230-area.js |
| revRestore | 17124 | 7 | — | 0230-area.js |
| revOpen | 17132 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17151 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17152 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17154 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17159 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17171 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17174 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17187 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17202 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17251 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17258 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17265 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17276 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17299 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17320 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17334 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17344 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17348 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17403 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17405 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17551 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17578 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17669 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17815 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17847 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17860 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17876 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17877 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17879 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17891 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17904 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17911 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17915 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17926 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18132 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18149 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18315 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18333 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18336 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18360 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18380 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18387 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18412 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18425 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18491 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18604 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18639 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18652 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18682 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18704 | 1 | — | 0260-volume.js |
| shapeTo3d | 18706 | 7 | — | 0260-volume.js |
| buildVolume3d | 18713 | 146 | — | 0260-volume.js |
| volumeAuto | 18861 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18873 | 7 | — | 0260-volume.js |
| drawSphere | 18882 | 26 | — | 0260-volume.js |
| clearVolume | 18909 | 8 | — | 0260-volume.js |
| setVolumeShade | 18919 | 15 | — | 0260-volume.js |
| solidNow | 18942 | 7 | — | 0260-volume.js |
| showSolidValues | 18949 | 17 | — | 0260-volume.js |
| solidRefresh | 18967 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18972 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18979 | 30 | — | 0260-volume.js |
| volumeSetup | 19010 | 10 | — | 0260-volume.js |
| realRegion | 19030 | 10 | — | 0260-volume.js |
| findRealRegion | 19040 | 58 | — | 0260-volume.js |
| signChanges | 19099 | 9 | — | 0260-volume.js |
| polar | 19108 | 1 | — | 0260-volume.js |
| regionExpr | 19111 | 6 | — | 0260-volume.js |
| regionNumeric | 19119 | 10 | — | 0260-volume.js |
| regionDigits | 19130 | 1 | — | 0260-volume.js |
| regionExact | 19136 | 1 | — | 0260-volume.js |
| regionIntegral | 19139 | 8 | — | 0260-volume.js |
| aboutValue | 19148 | 1 | — | 0260-volume.js |
| computeVolume | 19151 | 32 | — | 0260-volume.js |
| encOffer | 19186 | 9 | — | 0260-volume.js |
| computeSurface | 19197 | 71 | — | 0260-volume.js |
| encD | 19291 | 1 | — | 0260-volume.js |
| encGrid | 19293 | 5 | — | 0260-volume.js |
| encParts | 19299 | 22 | — | 0260-volume.js |
| encEdge | 19323 | 14 | — | 0260-volume.js |
| nearSimples | 19338 | 12 | — | 0260-volume.js |
| nearSimple | 19350 | 1 | — | 0260-volume.js |
| shiftSq | 19352 | 1 | — | 0260-volume.js |
| encValues | 19354 | 1 | — | 0260-volume.js |
| encRound | 19356 | 39 | — | 0260-volume.js |
| encRect | 19397 | 33 | — | 0260-volume.js |
| encSum | 19432 | 28 | — | 0260-volume.js |
| encNumeric | 19462 | 6 | — | 0260-volume.js |
| encText | 19469 | 12 | — | 0260-volume.js |
| encExpr | 19483 | 13 | — | 0260-volume.js |
| encIntegral | 19498 | 20 | — | 0260-volume.js |
| encRegion | 19521 | 34 | — | 0260-volume.js |
| computeEnclosed | 19556 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19646 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19647 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19660 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19672 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19693 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19695 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19795 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19868 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19885 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19885 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19887 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19895 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19910 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19918 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19924 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19959 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19969 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19981 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20065 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20071 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20080 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20159 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20161 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20170 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20195 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20226 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20292 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20312 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20325 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20336 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20337 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20343 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20401 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20402 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20402 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20403 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20404 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20405 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20406 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20443 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20457 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20458 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20464 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20488 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20497 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20532 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20539 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20542 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20549 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20567 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20574 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20602 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20609 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20614 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20615 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20805 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20818 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20868 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20876 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20892 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20926 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20944 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20945 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20952 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20958 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20970 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20975 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20990 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21009 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21030 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21080 | 10 | — | 0290-3d-plot-1.js |
| labText | 21091 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21094 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21095 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21106 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21121 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21126 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21145 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21160 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21189 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21191 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21193 | 1 | — | 0290-3d-plot-1.js |
| digits | 21195 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21205 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21209 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21216 | 29 | — | 0290-3d-plot-1.js |
| digText | 21246 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21255 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21257 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21259 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21263 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21275 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21355 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21364 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21380 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21387 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21560 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21587 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21616 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21637 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21649 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21662 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21675 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21733 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21736 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21765 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21843 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21874 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21915 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21960 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21967 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21973 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21982 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21987 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21993 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21994 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21995 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21999 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22000 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22001 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22009 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22061 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22085 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22142 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22172 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22205 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22229 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22236 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22295 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22302 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22513 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22532 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22575 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22578 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22579 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22581 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22585 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22591 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22706 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22755 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22775 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22910 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22923 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22980 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23101 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23266 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23309 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23510 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23531 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23533 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23544 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23563 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23594 | 1 | — | 0310-3d-plot-3.js |
| pp | 23596 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23599 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23606 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23616 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23623 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23661 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23701 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23709 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23716 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23746 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23748 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23755 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23772 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23786 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23861 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23976 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24046 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24075 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24128 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24153 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24212 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24224 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24476 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24480 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25267 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25280 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25301 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25332 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25552 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25553 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25555 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25564 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25565 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25567 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25570 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25571 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25577 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25588 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25589 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25602 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25635 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25649 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25669 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25692 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25716 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25736 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25753 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25758 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25764 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25778 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25779 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25796 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25822 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25833 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25857 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25870 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25897 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26440 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26446 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26448 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26467 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26525 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26529 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26535 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26543 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26556 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26761 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26823 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26826 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26829 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26830 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26831 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26857 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26864 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26876 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26885 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26905 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26928 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26934 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26938 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26957 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26995 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27039 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27073 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27075 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27076 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27082 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27084 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27096 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27109 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27121 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27132 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27151 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27164 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27186 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27193 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27205 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27210 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27255 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27283 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27298 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27346 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27569 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27594 | 14 | — | 0380-user-definitions.js |
| noteNames | 27609 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27628 | 8 | — | 0380-user-definitions.js |
| noArgument | 27637 | 1 | — | 0380-user-definitions.js |
| savedForm | 27639 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27644 | 30 | — | 0380-user-definitions.js |
| renameDef | 27678 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27689 | 5 | — | 0380-user-definitions.js |
| defsNow | 27695 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27701 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27717 | 1 | — | 0380-user-definitions.js |
| openDefs | 27718 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27873 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27881 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27900 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27928 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27938 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27939 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27948 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27959 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27969 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28013 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28034 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28046 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28059 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28072 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28073 | 28 | — | 0400-history-search-selection.js |
| selKey | 28106 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28107 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28131 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28156 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28164 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28193 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28201 | 12 | — | 0400-history-search-selection.js |
| selMore | 28213 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28286 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28291 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28303 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28304 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28320 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28329 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28359 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28373 | 7 | — | 0410-memory-keys.js |
| showMemory | 28380 | 10 | — | 0410-memory-keys.js |
| memOp | 28396 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28415 | 1 | — | 0410-memory-keys.js |
| memRecall | 28424 | 3 | — | 0410-memory-keys.js |
| memAdd | 28429 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28499 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28505 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28522 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28527 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28544 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28554 | 5 | — | 0420-what-is-new.js |
| CARDS | 28561 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28569 | 5 | — | 0420-what-is-new.js |
| closeNews | 28576 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28577 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28621 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28644 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28645 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28648 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28659 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28661 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28690 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28700 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28705 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28714 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28764 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28766 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28782 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28792 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28802 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28810 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28812 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28833 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28855 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28873 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28882 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28899 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28902 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28908 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28917 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28927 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28938 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28963 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28967 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28974 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28995 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28996 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29010 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29016 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29022 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29037 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29141 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29148 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29176 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29182 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29191 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29198 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29205 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29207 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29213 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29218 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29223 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29224 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29225 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29234 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29239 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29250 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29257 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29281 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29284 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29301 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29332 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29339 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29342 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29345 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29349 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29360 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29379 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29601 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29619 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29621 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29629 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29633 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29640 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29649 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29656 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29663 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29691 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29692 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29696 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29708 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29722 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29784 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29817 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29904 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29917 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29954 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29956 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29958 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29961 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29968 | 1 | — | 0440-everyday-calculations.js |
| grown | 29971 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29973 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30052 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30054 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30093 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30100 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30102 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30103 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30105 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30105 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30107 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30109 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30112 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30116 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30116 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30118 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30119 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30120 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30122 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30124 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30137 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30141 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30142 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30146 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30205 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30215 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30225 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30323 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30397 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30446 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30523 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30567 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30577 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30637 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30644 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30646 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30666 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30667 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30668 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30670 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30673 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30674 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30720 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30735 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30739 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30745 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30751 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30798 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30814 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30816 | 5 | — | 0460-statistics-1.js |
| statNum | 30822 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30837 | 5 | — | 0460-statistics-1.js |
| statVal | 30846 | 4 | — | 0460-statistics-1.js |
| statPlain | 30858 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30869 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30881 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30893 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30906 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30913 | 4 | — | 0460-statistics-1.js |
| statMedian | 30923 | 1 | — | 0460-statistics-1.js |
| statSum | 30927 | 5 | — | 0460-statistics-1.js |
| statOne | 30933 | 17 | — | 0460-statistics-1.js |
| allSame | 30953 | 1 | — | 0460-statistics-1.js |
| statLine | 30956 | 17 | — | 0460-statistics-1.js |
| statR2 | 30975 | 10 | — | 0460-statistics-1.js |
| statModels | 30986 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31106 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31120 | 1 | — | 0460-statistics-1.js |
| notePut | 31121 | 1 | — | 0460-statistics-1.js |
| noteSum | 31122 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31123 | 21 | — | 0460-statistics-1.js |
| slipKey | 31172 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31174 | 155 | — | 0460-statistics-1.js |
| importDecode | 31344 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31362 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31383 | 7 | — | 0460-statistics-1.js |
| importParse | 31391 | 33 | — | 0460-statistics-1.js |
| importFailText | 31424 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31435 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31450 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31526 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31550 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31556 | 2 | — | 0460-statistics-1.js |
| noteWord | 31560 | 1 | — | 0460-statistics-1.js |
| noteUses | 31562 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31576 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32270 | 9 | — | 0470-statistics-2.js |
| DISTS | 32280 | 7 | — | 0470-statistics-2.js |
| distCheck | 32289 | 7 | — | 0470-statistics-2.js |
| distPdf | 32297 | 14 | — | 0470-statistics-2.js |
| distMoments | 32332 | 7 | — | 0470-statistics-2.js |
| distRange | 32339 | 8 | — | 0470-statistics-2.js |
| distExpr | 32353 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32370 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32413 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32441 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32457 | 8 | — | 0470-statistics-2.js |
| tickNum | 32465 | 1 | — | 0470-statistics-2.js |
| binStep | 32469 | 10 | — | 0470-statistics-2.js |
| statPoly | 32480 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32501 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32503 | 1 | — | 0470-statistics-2.js |
| statsNow | 32509 | 1 | — | 0470-statistics-2.js |
| statsWith | 32516 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32528 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32551 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32565 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33315 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33319 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33320 | 1 | — | 0470-statistics-2.js |
| unitKind | 33331 | 1 | — | 0470-statistics-2.js |
| convUnits | 33334 | 1 | — | 0470-statistics-2.js |
| unitShort | 33336 | 1 | — | 0470-statistics-2.js |
| unitName | 33338 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33340 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33341 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33343 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33345 | 4 | — | 0470-statistics-2.js |
| plainText | 33355 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33357 | 6 | — | 0470-statistics-2.js |
| currencySign | 33364 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33369 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33371 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33374 | 1 | — | 0470-statistics-2.js |
| unitParts | 33376 | 12 | — | 0470-statistics-2.js |
| unitFind | 33389 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33403 | 33 | — | 0470-statistics-2.js |
| openConverter | 33438 | 5 | — | 0470-statistics-2.js |
| convertPane | 33450 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33457 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33910 | 1 | — | 0480-tools-1.js |
| toolMatches | 33911 | 6 | — | 0480-tools-1.js |
| toolTexts | 33922 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33935 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33944 | 4 | — | 0480-tools-1.js |
| toolMoment | 33953 | 1 | — | 0480-tools-1.js |
| toolCopy | 33954 | 1 | — | 0480-tools-1.js |
| toolKeep | 33955 | 1 | — | 0480-tools-1.js |
| toolMemo | 33957 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33958 | 1 | — | 0480-tools-1.js |
| itApi | 33959 | 8 | — | 0480-tools-1.js |
| loadCAD | 33968 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33974 | 4 | — | 0480-tools-1.js |
| cadApi | 33978 | 12 | — | 0480-tools-1.js |
| openCAD | 33990 | 4 | — | 0480-tools-1.js |
| pickCad | 33996 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34021 | 8 | — | 0480-tools-1.js |
| cadArrived | 34029 | 26 | — | 0480-tools-1.js |
| loadAR | 34056 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34059 | 4 | — | 0480-tools-1.js |
| arApi | 34065 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34072 | 3 | — | 0480-tools-1.js |
| loadTech | 34078 | 4 | — | 0480-tools-1.js |
| jsonOf | 34082 | 1 | — | 0480-tools-1.js |
| techApi | 34083 | 23 | — | 0480-tools-1.js |
| openTech | 34106 | 3 | — | 0480-tools-1.js |
| openToolLine | 34110 | 1 | — | 0480-tools-1.js |
| itKindOf | 34115 | 17 | — | 0480-tools-1.js |
| itWork | 34132 | 4 | — | 0480-tools-1.js |
| itPreview | 34137 | 8 | — | 0480-tools-1.js |
| itCommit | 34146 | 13 | — | 0480-tools-1.js |
| updateItBand | 34162 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34178 | 3 | — | 0480-tools-1.js |
| useTool | 34181 | 11 | — | 0480-tools-1.js |
| toolRow | 34192 | 5 | — | 0480-tools-1.js |
| openTools | 34197 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34263 | 2 | — | 0480-tools-1.js |
| PV | 34266 | 23 | — | 0480-tools-1.js |
| PHYS | 34291 | 146 | — | 0480-tools-1.js |
| sigDigits | 34438 | 8 | — | 0480-tools-1.js |
| sigRound | 34450 | 16 | — | 0480-tools-1.js |
| unitShow | 34467 | 1 | — | 0480-tools-1.js |
| supNum | 34468 | 1 | — | 0480-tools-1.js |
| unitDim | 34471 | 8 | — | 0480-tools-1.js |
| closedExpr | 34482 | 1 | — | 0480-tools-1.js |
| physValue | 34483 | 16 | — | 0480-tools-1.js |
| physParse | 34500 | 6 | — | 0480-tools-1.js |
| physAsk | 34519 | 1 | — | 0480-tools-1.js |
| physGate | 34521 | 21 | — | 0480-tools-1.js |
| physSolve | 34542 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34594 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34791 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34792 | 1 | — | 0480-tools-1.js |
| prRng | 34795 | 5 | — | 0480-tools-1.js |
| prGcd | 34800 | 1 | — | 0480-tools-1.js |
| prQ | 34801 | 1 | — | 0480-tools-1.js |
| prQtext | 34802 | 1 | — | 0480-tools-1.js |
| prPoly | 34805 | 9 | — | 0480-tools-1.js |
| prMake | 34815 | 75 | — | 0480-tools-1.js |
| prSteps | 34891 | 1 | — | 0480-tools-1.js |
| prAsk | 34892 | 6 | — | 0480-tools-1.js |
| prAnswer | 34899 | 8 | — | 0480-tools-1.js |
| prParts | 34908 | 7 | — | 0480-tools-1.js |
| prJudge | 34916 | 23 | — | 0480-tools-1.js |
| prHint | 34940 | 11 | — | 0480-tools-1.js |
| prRedo | 34951 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34952 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34953 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34957 | 2 | — | 0480-tools-1.js |
| prIsIT | 34959 | 1 | — | 0480-tools-1.js |
| prSub | 34960 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34961 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34962 | 76 | — | 0480-tools-1.js |
| prAskIT | 35038 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35064 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35076 | 18 | — | 0480-tools-1.js |
| prHintIT | 35095 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35123 | 32 | — | 0480-tools-1.js |
| itGoName | 35271 | 6 | — | 0490-tools-2.js |
| itGo | 35277 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35282 | 23 | — | 0490-tools-2.js |
| openITIndex | 35305 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35319 | 13 | — | 0490-tools-2.js |
| prPrint | 35332 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35342 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35452 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35536 | 1 | — | 0490-tools-2.js |
| cardOf | 35545 | 1 | — | 0490-tools-2.js |
| levelName | 35546 | 1 | — | 0490-tools-2.js |
| openLearn | 35547 | 30 | — | 0490-tools-2.js |
| cardGraph | 35578 | 37 | — | 0490-tools-2.js |
| cardExample | 35619 | 18 | — | 0490-tools-2.js |
| cardSection | 35637 | 1 | — | 0490-tools-2.js |
| symLearned | 35654 | 1 | — | 0490-tools-2.js |
| symDictInto | 35655 | 25 | — | 0490-tools-2.js |
| symExample | 35684 | 7 | — | 0490-tools-2.js |
| symSlider | 35692 | 28 | — | 0490-tools-2.js |
| openSymCard | 35721 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35748 | 33 | — | 0490-tools-2.js |
| openCard | 35782 | 34 | — | 0490-tools-2.js |
| autoArgs | 35817 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35818 | 27 | — | 0490-tools-2.js |
| keyWhere | 35849 | 8 | — | 0490-tools-2.js |
| howShown | 35857 | 1 | — | 0490-tools-2.js |
| howGo | 35858 | 1 | — | 0490-tools-2.js |
| howRow | 35859 | 9 | — | 0490-tools-2.js |
| cardForLine | 35869 | 24 | — | 0490-tools-2.js |
| cardKeys | 35894 | 1 | — | 0490-tools-2.js |
| cardHow | 35899 | 7 | — | 0490-tools-2.js |
| lsE | 35907 | 1 | — | 0490-tools-2.js |
| lsS | 35908 | 1 | — | 0490-tools-2.js |
| ownText | 35910 | 1 | — | 0490-tools-2.js |
| lessonFill | 35921 | 10 | — | 0490-tools-2.js |
| prHow | 35933 | 1 | — | 0490-tools-2.js |
| unitSheet | 35936 | 10 | — | 0490-tools-2.js |
| newestLine | 35949 | 1 | — | 0490-tools-2.js |
| openToolId | 35950 | 1 | — | 0490-tools-2.js |
| open3dTry | 35951 | 7 | — | 0490-tools-2.js |
| needLine | 35958 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35959 | 36 | — | 0490-tools-2.js |
| openAppCard | 35995 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36014 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36019 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36027 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36039 | 8 | — | 0500-lists.js |
| openLists | 36047 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36071 | 2 | — | 0510-result-actions.js |
| copyActs | 36073 | 1 | — | 0510-result-actions.js |
| valueSheet | 36074 | 6 | — | 0510-result-actions.js |
| resultSheet | 36088 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36101 | 7 | — | 0510-result-actions.js |
| keepResult | 36116 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36294 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36502 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36545 | 1 | — | 0520-settings.js |
| updateChips | 36546 | 12 | — | 0520-settings.js |
| fitBar | 36566 | 6 | — | 0520-settings.js |
| fitEntry | 36591 | 27 | — | 0520-settings.js |
| fieldInSight | 36620 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36630 | 10 | — | 0520-settings.js |
| precisionOther | 36641 | 6 | — | 0520-settings.js |
| cycle | 36647 | 7 | — | 0520-settings.js |
| quickNow | 36658 | 1 | — | 0520-settings.js |
| quickSheet | 36659 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36681 | 6 | — | 0520-settings.js |
| saveSettings | 36692 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36710 | 5 | — | 0530-about.js |
| shareApp | 36716 | 6 | — | 0530-about.js |
| sendFeedback | 36724 | 9 | — | 0530-about.js |
| openAbout | 36733 | 51 | — | 0530-about.js |
| loadLicenses | 36785 | 10 | — | 0530-about.js |
| openLicenses | 36795 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36824 | 1 | — | 0540-pro.js |
| proPrompt | 36830 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36867 | 5 | — | 0540-pro.js |
| openTerms | 36875 | 1 | — | 0540-pro.js |
| cautionLine | 36881 | 4 | — | 0540-pro.js |
| joinSentences | 36886 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36891 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36903 | 1 | — | 0540-pro.js |
| PRO_LINE | 36905 | 24 | — | 0540-pro.js |
| PRO_INFO | 36930 | 32 | — | 0540-pro.js |
| proFeatures | 36966 | 7 | — | 0540-pro.js |
| proIco | 36996 | 6 | — | 0540-pro.js |
| freeFeatures | 37003 | 6 | — | 0540-pro.js |
| openPro | 37009 | 7 | — | 0540-pro.js |
| proStrip | 37020 | 18 | — | 0540-pro.js |
| fillPro | 37038 | 78 | — | 0540-pro.js |
| buyPro | 37116 | 4 | — | 0540-pro.js |
| restorePro | 37120 | 5 | — | 0540-pro.js |
| proChanged | 37126 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37142 | 30 | — | 0550-export.js |
| plainNumber | 37177 | 4 | — | 0550-export.js |
| clearHistImport | 37189 | 4 | histImport | 0550-export.js |
| importHistory | 37193 | 6 | histImport | 0550-export.js |
| csvContext | 37214 | 6 | — | 0550-export.js |
| readContext | 37220 | 13 | — | 0550-export.js |
| mapSnapshot | 37233 | 1 | — | 0550-export.js |
| fitFormOk | 37238 | 1 | — | 0550-export.js |
| histArith | 37239 | 1 | — | 0550-export.js |
| histValueOk | 37240 | 1 | — | 0550-export.js |
| saysExact | 37243 | 1 | — | 0550-export.js |
| keptValueOk | 37244 | 1 | — | 0550-export.js |
| histDec | 37252 | 1 | — | 0550-export.js |
| histKindCell | 37260 | 1 | — | 0550-export.js |
| histValueCell | 37268 | 1 | — | 0550-export.js |
| histSolFits | 37271 | 9 | — | 0550-export.js |
| histValueFits | 37283 | 21 | — | 0550-export.js |
| histToolFromFile | 37308 | 15 | — | 0550-export.js |
| exprForm | 37327 | 1 | — | 0550-export.js |
| histKeyExpr | 37328 | 1 | — | 0550-export.js |
| histFromComma | 37330 | 7 | — | 0550-export.js |
| histFromFile | 37341 | 6 | — | 0550-export.js |
| histExprFromFile | 37350 | 4 | — | 0550-export.js |
| histMinute | 37356 | 1 | — | 0550-export.js |
| histFileSame | 37369 | 23 | — | 0550-export.js |
| histAnswerKey | 37395 | 6 | — | 0550-export.js |
| histSameLine | 37404 | 2 | — | 0550-export.js |
| renumberRead | 37410 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37425 | 6 | — | 0550-export.js |
| parseHistoryFile | 37432 | 94 | — | 0550-export.js |
| histCsvKey | 37551 | 1 | — | 0550-export.js |
| readHistoryFile | 37560 | 85 | histPinned | 0550-export.js |
| historyFileText | 37649 | 1 | — | 0550-export.js |
| exportHistory | 37652 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37683 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37688 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37696 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37706 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37712 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37721 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37739 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37769 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37792 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37799 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37836 | 7 | — | 0570-back-pause.js |
| resetKeys | 37847 | 5 | — | 0570-back-pause.js |
| resetSheet | 37852 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37877 | 12 | — | 0570-back-pause.js |
| undoReady | 37891 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37895 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37897 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37900 | 7 | — | 0570-back-pause.js |
| resetAll | 37907 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37937 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37946 | 23 | — | 0570-back-pause.js |
| defsOf | 37969 | 1 | — | 0570-back-pause.js |
| namesGone | 37971 | 10 | — | 0570-back-pause.js |
| putBackLater | 37984 | 7 | — | 0570-back-pause.js |
| lostSheet | 37993 | 10 | — | 0570-back-pause.js |
| resetUndo | 38003 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38064 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38073 | 4 | — | 0570-back-pause.js |
| plainObj | 38077 | 1 | — | 0570-back-pause.js |
| keptInner | 38079 | 1 | — | 0570-back-pause.js |
| nameOk | 38081 | 1 | — | 0570-back-pause.js |
| textOk | 38082 | 1 | — | 0570-back-pause.js |
| defVarOk | 38083 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38084 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38087 | 2 | — | 0570-back-pause.js |
| backupValue | 38090 | 57 | — | 0570-back-pause.js |
| backupCheck | 38150 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38199 | 4 | — | 0570-back-pause.js |
| utf8Size | 38224 | 10 | — | 0570-back-pause.js |
| megabytes | 38234 | 1 | — | 0570-back-pause.js |
| groupedInt | 38235 | 1 | — | 0570-back-pause.js |
| backupOver | 38237 | 35 | — | 0570-back-pause.js |
| backupData | 38273 | 24 | — | 0570-back-pause.js |
| backupExport | 38297 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38334 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38348 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38366 | 13 | — | 0570-back-pause.js |
| backupArrived | 38380 | 7 | — | 0570-back-pause.js |
| backupSheet | 38388 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38418 | 1 | — | 0570-back-pause.js |
| defineEach | 38420 | 13 | — | 0570-back-pause.js |
| backupApply | 38433 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38484 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38485 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38518 | 3 | — | 0580-boot.js |
| activeSkin | 38521 | 1 | — | 0580-boot.js |
| skinFace | 38523 | 6 | — | 0580-boot.js |
| openSettingAt | 38530 | 8 | — | 0580-boot.js |
| openThemes | 38539 | 5 | — | 0580-boot.js |
| closeSkinTip | 38549 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38550 | 21 | skinTip | 0580-boot.js |
| tellBars | 38574 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38584 | 7 | — | 0580-boot.js |
| addKeyHint | 38592 | 4 | — | 0580-boot.js |
| syncKeyHints | 38596 | 6 | — | 0580-boot.js |
| fitKeyHints | 38604 | 13 | — | 0580-boot.js |
| applyTheme | 38618 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38649 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38674 | 19 | — | 0580-boot.js |
| chooseLanguage | 38696 | 5 | — | 0580-boot.js |
| langAutoLabel | 38702 | 5 | — | 0580-boot.js |
| langAutoNote | 38707 | 1 | — | 0580-boot.js |
| setLanguage | 38708 | 25 | — | 0580-boot.js |
| boot | 38757 | 29 | — | 0580-boot.js |
| startupMark | 38791 | 8 | — | 0580-boot.js |
| startEngine | 38799 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
