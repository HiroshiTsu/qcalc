# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,804、ページの関数の一番上の関数 1,769、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24439 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32517 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31528 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25856 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5622 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24183 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33409 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27304 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29334 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14522 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36242 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17885 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26514 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23268 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9542 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20574 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34542 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22261 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21346 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18108 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23060 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11963 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31126 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27676 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18672 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34239 | 146 | tools | 0480-tools-1.js |
| revShells | 17364 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17628 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4975 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15226 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12132 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29571 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11284 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27857 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8658 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27970 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31400 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13274 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38431 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5551 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5551 | 3 | 2 | commit, commitWork |
| skinTip | 38496 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5551 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12621 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13274 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37134 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28759 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36648 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5551 | 2 | 1 | commitWork |
| flashTimer | 5916 | 2 | 1 | flashRecorded |
| iRad | 15632 | 2 | 1 | computeCurveSolid |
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
| sourceOf | 5361 | 12 | — | 0100-giac-1.js |
| showUnitLine | 5404 | 25 | — | 0100-giac-1.js |
| showPreview | 5437 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5449 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5450 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5451 | 36 | — | 0100-giac-1.js |
| inchHint | 5490 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5504 | 1 | — | 0100-giac-1.js |
| symbolNote | 5507 | 21 | — | 0100-giac-1.js |
| inNote | 5529 | 4 | — | 0100-giac-1.js |
| inchNote | 5533 | 10 | — | 0100-giac-1.js |
| cutMessage | 5544 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5566 | 1 | — | 0100-giac-1.js |
| fieldStep | 5567 | 1 | — | 0100-giac-1.js |
| later | 5568 | 1 | — | 0100-giac-1.js |
| waits | 5569 | 1 | — | 0100-giac-1.js |
| commit | 5590 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5609 | 7 | — | 0100-giac-1.js |
| exactCame | 5619 | 3 | — | 0100-giac-1.js |
| commitWork | 5622 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5908 | 1 | — | 0100-giac-1.js |
| keptStale | 5909 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5913 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5917 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5927 | 12 | — | 0100-giac-1.js |
| keepLine | 5939 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5980 | 20 | — | 0100-giac-1.js |
| releaseKept | 6002 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6034 | 1 | — | 0100-giac-1.js |
| keptCut | 6041 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6092 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6117 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6145 | 16 | — | 0100-giac-1.js |
| definitionMade | 6161 | 27 | — | 0100-giac-1.js |
| setInput | 6188 | 12 | — | 0100-giac-1.js |
| hasAns | 6206 | 1 | — | 0110-giac-2.js |
| ansResolved | 6207 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6228 | 7 | — | 0110-giac-2.js |
| announce | 6260 | 7 | — | 0110-giac-2.js |
| formBoxes | 6293 | 1 | — | 0110-giac-2.js |
| cfRow | 6295 | 1 | — | 0110-giac-2.js |
| cfCol | 6296 | 1 | — | 0110-giac-2.js |
| cfOp | 6297 | 1 | — | 0110-giac-2.js |
| cfBig | 6298 | 1 | — | 0110-giac-2.js |
| cfT | 6299 | 1 | — | 0110-giac-2.js |
| cfLbl | 6300 | 1 | — | 0110-giac-2.js |
| textWidth | 6400 | 1 | — | 0110-giac-2.js |
| cfTeX | 6402 | 1 | — | 0110-giac-2.js |
| renderTeX | 6403 | 4 | — | 0110-giac-2.js |
| scanBox | 6411 | 11 | — | 0110-giac-2.js |
| boxText | 6423 | 5 | — | 0110-giac-2.js |
| asUnknown | 6431 | 5 | — | 0110-giac-2.js |
| formUnknown | 6439 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6441 | 9 | — | 0110-giac-2.js |
| formVar | 6451 | 5 | — | 0110-giac-2.js |
| formValue | 6456 | 10 | — | 0110-giac-2.js |
| eqNames | 6467 | 4 | — | 0110-giac-2.js |
| countEq | 6471 | 1 | — | 0110-giac-2.js |
| formProblems | 6473 | 36 | — | 0110-giac-2.js |
| formMissing | 6510 | 9 | — | 0110-giac-2.js |
| openForm | 6520 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6643 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6705 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6729 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6779 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6783 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6818 | 7 | — | 0110-giac-2.js |
| showCellPos | 6825 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6830 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6859 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6869 | 1 | — | 0110-giac-2.js |
| buildEquations | 6870 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6904 | 2 | — | 0110-giac-2.js |
| removeEquation | 6906 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6917 | 6 | — | 0110-giac-2.js |
| eqSide | 6924 | 5 | — | 0110-giac-2.js |
| solveExpr | 6929 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6943 | 4 | — | 0110-giac-2.js |
| closeForm | 6947 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6959 | 4 | — | 0110-giac-2.js |
| focusBox | 6966 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6975 | 11 | — | 0110-giac-2.js |
| formEnter | 6989 | 17 | — | 0110-giac-2.js |
| formChanged | 7006 | 68 | — | 0110-giac-2.js |
| revealResult | 7078 | 14 | — | 0110-giac-2.js |
| formInsert | 7093 | 17 | — | 0110-giac-2.js |
| formCalculate | 7110 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7143 | 8 | — | 0110-giac-2.js |
| formRestore | 7151 | 8 | — | 0110-giac-2.js |
| formRemember | 7160 | 19 | — | 0110-giac-2.js |
| keepDraft | 7182 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7187 | 5 | — | 0110-giac-2.js |
| formStep | 7193 | 14 | — | 0110-giac-2.js |
| formClear | 7207 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7218 | 23 | — | 0110-giac-2.js |
| matrixCells | 7242 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7252 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7265 | 8 | — | 0110-giac-2.js |
| tableIn | 7282 | 18 | — | 0110-giac-2.js |
| splitRow | 7300 | 1 | — | 0110-giac-2.js |
| pasteValue | 7307 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7315 | 10 | — | 0110-giac-2.js |
| pastedValues | 7326 | 7 | — | 0110-giac-2.js |
| pastedCells | 7334 | 8 | — | 0110-giac-2.js |
| pasteText | 7344 | 6 | — | 0110-giac-2.js |
| clipApi | 7353 | 1 | — | 0110-giac-2.js |
| clipShow | 7356 | 4 | — | 0110-giac-2.js |
| clipLook | 7360 | 8 | — | 0110-giac-2.js |
| clipPaste | 7368 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7381 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7450 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7459 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7488 | 27 | — | 0110-giac-2.js |
| parseBlock | 7516 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7530 | 21 | — | 0110-giac-2.js |
| formPaste | 7551 | 28 | — | 0110-giac-2.js |
| splitTop | 7581 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7592 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7635 | 9 | — | 0110-giac-2.js |
| hasX | 7650 | 1 | — | 0110-giac-2.js |
| r6 | 7651 | 1 | — | 0110-giac-2.js |
| eqVars | 7652 | 4 | — | 0110-giac-2.js |
| formGraphable | 7656 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7676 | 12 | — | 0110-giac-2.js |
| around | 7688 | 1 | — | 0110-giac-2.js |
| pairText | 7689 | 1 | — | 0110-giac-2.js |
| formGraph | 7690 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7774 | 11 | — | 0120-giac-3.js |
| plotSystem | 7786 | 15 | — | 0120-giac-3.js |
| matrixRows | 7812 | 15 | — | 0120-giac-3.js |
| graphRoute | 7827 | 39 | — | 0120-giac-3.js |
| graphOf | 7866 | 23 | — | 0120-giac-3.js |
| graphLabel | 7890 | 2 | — | 0120-giac-3.js |
| plottable | 7897 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7906 | 1 | — | 0120-giac-3.js |
| beforeClose | 7908 | 4 | — | 0120-giac-3.js |
| selectBox | 7914 | 17 | — | 0120-giac-3.js |
| firstPart | 7933 | 1 | — | 0120-giac-3.js |
| referenceParts | 7947 | 1 | — | 0120-giac-3.js |
| referenceText | 7948 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7949 | 1 | — | 0120-giac-3.js |
| lineRefs | 7951 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7952 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7979 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8001 | 1 | — | 0120-giac-3.js |
| refsPut | 8003 | 22 | — | 0120-giac-3.js |
| putAns | 8029 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8040 | 1 | — | 0120-giac-3.js |
| isOwnName | 8051 | 1 | — | 0120-giac-3.js |
| ansApart | 8052 | 1 | — | 0120-giac-3.js |
| ansFixed | 8053 | 12 | — | 0120-giac-3.js |
| ansNot | 8065 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8079 | 1 | — | 0120-giac-3.js |
| hasConstant | 8112 | 4 | — | 0120-giac-3.js |
| rowValue | 8117 | 9 | — | 0120-giac-3.js |
| insertText | 8130 | 1 | — | 0120-giac-3.js |
| wrapValue | 8131 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8134 | 7 | — | 0120-giac-3.js |
| roundHowText | 8142 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8148 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8154 | 1 | — | 0120-giac-3.js |
| sureZeros | 8159 | 5 | — | 0120-giac-3.js |
| farFrom | 8165 | 8 | — | 0120-giac-3.js |
| halfUlp | 8174 | 1 | — | 0120-giac-3.js |
| keptValue | 8182 | 10 | — | 0120-giac-3.js |
| applyUnc | 8194 | 1 | — | 0120-giac-3.js |
| settlePM | 8199 | 1 | — | 0120-giac-3.js |
| settleUnc | 8204 | 23 | — | 0120-giac-3.js |
| pmRight | 8244 | 1 | — | 0120-giac-3.js |
| lossKind | 8245 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8260 | 1 | — | 0120-giac-3.js |
| lossFound | 8264 | 18 | — | 0120-giac-3.js |
| settleLoss | 8284 | 35 | — | 0120-giac-3.js |
| lossPreview | 8321 | 6 | — | 0120-giac-3.js |
| decParts | 8329 | 1 | — | 0120-giac-3.js |
| sigDigits | 8331 | 1 | — | 0120-giac-3.js |
| roundSig | 8333 | 1 | — | 0120-giac-3.js |
| decAgree | 8335 | 1 | — | 0120-giac-3.js |
| curPrecision | 8337 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8341 | 1 | — | 0120-giac-3.js |
| ansBack | 8357 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8375 | 1 | — | 0120-giac-3.js |
| bigGet | 8381 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8384 | 1 | — | 0120-giac-3.js |
| bigTried | 8385 | 1 | — | 0120-giac-3.js |
| hpGet | 8386 | 1 | — | 0120-giac-3.js |
| selUnc | 8390 | 5 | — | 0120-giac-3.js |
| lineUsable | 8396 | 1 | — | 0120-giac-3.js |
| refApprox | 8398 | 7 | — | 0120-giac-3.js |
| refineRefs | 8409 | 36 | — | 0120-giac-3.js |
| askExact | 8453 | 6 | — | 0120-giac-3.js |
| askValue | 8459 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8468 | 12 | — | 0120-giac-3.js |
| knowSure | 8482 | 26 | — | 0120-giac-3.js |
| sureRefs | 8509 | 6 | — | 0120-giac-3.js |
| lineAgain | 8520 | 1 | — | 0120-giac-3.js |
| ungrouped | 8521 | 1 | — | 0120-giac-3.js |
| bigExact | 8522 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8563 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8575 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8581 | 4 | — | 0120-giac-3.js |
| insertResult | 8586 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8625 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8634 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8636 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8642 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8643 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8651 | 1 | — | 0120-giac-3.js |
| renderHistory | 8659 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8698 | 4 | — | 0120-giac-3.js |
| drawOlder | 8702 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8717 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8721 | 12 | — | 0120-giac-3.js |
| historyItem | 8734 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8797 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8823 | 16 | — | 0120-giac-3.js |
| oneItems | 8846 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8847 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8848 | 11 | — | 0120-giac-3.js |
| oneLines | 8859 | 14 | — | 0120-giac-3.js |
| edgeFade | 8875 | 6 | — | 0120-giac-3.js |
| fadeSel | 8885 | 1 | — | 0120-giac-3.js |
| fadesIn | 8886 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8899 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8911 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8942 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8994 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8995 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9003 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9038 | 1 | — | 0120-giac-3.js |
| historyMenu | 9039 | 93 | — | 0120-giac-3.js |
| functionOfX | 9135 | 8 | — | 0120-giac-3.js |
| outerParens | 9144 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9163 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9222 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9232 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9242 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9255 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9260 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9272 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9274 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9287 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9290 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9310 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9316 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9317 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9324 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9354 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9355 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9359 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9377 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9495 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9542 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9733 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9795 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9830 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9851 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10965 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10979 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10982 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10988 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10989 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11006 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11010 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11011 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11023 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11033 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11095 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11135 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11268 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11310 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11317 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11318 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11330 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11331 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11332 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11333 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11339 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11365 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11376 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11390 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11458 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11500 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11509 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11518 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11527 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11537 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11553 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11561 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11567 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11583 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11588 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11600 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11601 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11603 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11606 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11612 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11625 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11626 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11628 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11635 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11653 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11664 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11669 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11683 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11699 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11706 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11714 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11715 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11764 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11766 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11813 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11831 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11839 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11860 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11861 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11874 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11890 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11924 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11938 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11945 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11946 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11958 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11963 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12124 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12134 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12152 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12161 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12182 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12188 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12209 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12215 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12225 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12240 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12272 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12277 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12316 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12346 | 4 | — | 0150-a-line-of-the.js |
| layers | 12350 | 17 | — | 0150-a-line-of-the.js |
| panel | 12369 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12414 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12489 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12497 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12514 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12565 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12595 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12622 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12627 | 14 | — | 0160-examples.js |
| runStarter | 12641 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12651 | 1 | — | 0160-examples.js |
| useExample | 12793 | 4 | — | 0160-examples.js |
| openExamples | 12797 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12833 | 8 | — | 0170-catalogs.js |
| readCatalog | 12841 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12895 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12903 | 7 | — | 0170-catalogs.js |
| catName | 12951 | 1 | — | 0170-catalogs.js |
| openCatalog | 13113 | 68 | — | 0170-catalogs.js |
| localName | 13186 | 8 | — | 0170-catalogs.js |
| catalogRow | 13194 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13234 | 6 | — | 0170-catalogs.js |
| argSep | 13242 | 1 | — | 0170-catalogs.js |
| syntaxText | 13243 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13254 | 4 | — | 0170-catalogs.js |
| useItem | 13258 | 5 | — | 0170-catalogs.js |
| unitText | 13301 | 5 | — | 0170-catalogs.js |
| loadSugData | 13306 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13313 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13341 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13357 | 15 | — | 0170-catalogs.js |
| unitsIn | 13374 | 14 | — | 0170-catalogs.js |
| unitNote | 13388 | 1 | — | 0170-catalogs.js |
| conversionChips | 13416 | 13 | — | 0170-catalogs.js |
| nameChips | 13431 | 40 | — | 0170-catalogs.js |
| unitCategory | 13472 | 4 | — | 0170-catalogs.js |
| showSuggest | 13476 | 11 | — | 0170-catalogs.js |
| applySuggest | 13488 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13515 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13557 | 62 | — | 0170-catalogs.js |
| argContext | 13625 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13643 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13680 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13712 | 1 | — | 0180-plot.js |
| topParts | 13714 | 12 | — | 0180-plot.js |
| topEquals | 13727 | 9 | — | 0180-plot.js |
| polarText | 13737 | 1 | — | 0180-plot.js |
| lineItems | 13739 | 28 | — | 0180-plot.js |
| equal2dKey | 13771 | 1 | — | 0180-plot.js |
| equal2dFor | 13772 | 9 | — | 0180-plot.js |
| plotItems | 13781 | 7 | — | 0180-plot.js |
| itemDefines | 13791 | 1 | — | 0180-plot.js |
| boxKind | 13806 | 1 | — | 0180-plot.js |
| tRange | 13808 | 1 | — | 0180-plot.js |
| sampleCurve | 13810 | 28 | — | 0180-plot.js |
| marchCells | 13840 | 48 | — | 0180-plot.js |
| gridAxis | 13888 | 1 | — | 0180-plot.js |
| computeImplicit | 13890 | 50 | — | 0180-plot.js |
| implicitWindow | 13941 | 8 | — | 0180-plot.js |
| shownExpr | 13952 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13964 | 1 | — | 0190-sliders.js |
| fkLetters | 13967 | 4 | — | 0190-sliders.js |
| sliderLetters | 13971 | 10 | — | 0190-sliders.js |
| withSliders | 13982 | 4 | — | 0190-sliders.js |
| sliderOf | 13989 | 9 | — | 0190-sliders.js |
| sliderSet | 13998 | 5 | — | 0190-sliders.js |
| sliderValues | 14003 | 5 | — | 0190-sliders.js |
| sliderShown | 14008 | 1 | — | 0190-sliders.js |
| sliderBox | 14011 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14139 | 22 | — | 0190-sliders.js |
| sliderGif | 14163 | 39 | — | 0190-sliders.js |
| frameWithBand | 14203 | 12 | — | 0190-sliders.js |
| closedCurve | 14217 | 6 | — | 0190-sliders.js |
| selfCrossings | 14229 | 35 | — | 0190-sliders.js |
| crossesItself | 14264 | 40 | — | 0190-sliders.js |
| polarCover | 14313 | 42 | — | 0190-sliders.js |
| overlapShare | 14355 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14395 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14426 | 1 | — | 0190-sliders.js |
| curveValue | 14427 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14448 | 23 | — | 0190-sliders.js |
| computeCurves | 14471 | 12 | — | 0190-sliders.js |
| curvesBox | 14484 | 8 | — | 0190-sliders.js |
| drawCurves | 14492 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14512 | 10 | — | 0190-sliders.js |
| openPlot | 14522 | 213 | — | 0190-sliders.js |
| openPlotWith | 14743 | 30 | — | 0190-sliders.js |
| askEngine | 14778 | 4 | — | 0190-sliders.js |
| askNumber | 14787 | 4 | — | 0190-sliders.js |
| askText | 14793 | 1 | — | 0190-sliders.js |
| withoutC | 14797 | 8 | — | 0190-sliders.js |
| applyPending | 14806 | 45 | — | 0190-sliders.js |
| compute | 14851 | 98 | — | 0190-sliders.js |
| autoView | 14949 | 50 | — | 0190-sliders.js |
| ctlRoom | 15000 | 4 | — | 0190-sliders.js |
| withoutRoom | 15005 | 5 | — | 0190-sliders.js |
| gifRoom | 15011 | 5 | — | 0190-sliders.js |
| niceStep | 15016 | 6 | — | 0190-sliders.js |
| fmt | 15023 | 7 | — | 0190-sliders.js |
| gridValues | 15032 | 8 | — | 0190-sliders.js |
| viewOk | 15041 | 4 | — | 0190-sliders.js |
| draw | 15045 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15156 | 27 | — | 0190-sliders.js |
| shortValue | 15185 | 10 | — | 0190-sliders.js |
| zoom | 15195 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15226 | 134 | — | 0190-sliders.js |
| showPoint | 15360 | 22 | — | 0190-sliders.js |
| setItems | 15383 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15415 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15463 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15464 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15469 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15485 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15489 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15490 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15505 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15534 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15544 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15569 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15630 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15635 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15638 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15642 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15653 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15664 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15674 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15700 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15718 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15742 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15754 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15763 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15776 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15796 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15819 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15827 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15829 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15843 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15869 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15871 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15877 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15892 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15900 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15902 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15922 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15945 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15951 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15958 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15980 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16011 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16017 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16027 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16059 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16079 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16081 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16091 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16109 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16117 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16124 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16141 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16153 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16166 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16168 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16173 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16179 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16180 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16182 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16183 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16190 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16200 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16208 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16260 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16265 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16273 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16288 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16320 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16389 | 65 | — | 0230-area.js |
| syncAreaBox | 16455 | 8 | — | 0230-area.js |
| setAreaOpen | 16465 | 11 | — | 0230-area.js |
| revToggled | 16478 | 11 | — | 0230-area.js |
| revFailed | 16497 | 6 | — | 0230-area.js |
| revLit | 16503 | 1 | — | 0230-area.js |
| revTo3d | 16504 | 25 | — | 0230-area.js |
| revHint | 16531 | 13 | — | 0230-area.js |
| revReady | 16546 | 7 | — | 0230-area.js |
| buildShapes | 16557 | 27 | — | 0230-area.js |
| buildShapes2d | 16584 | 1 | — | 0230-area.js |
| drawShape2d | 16587 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16599 | 23 | — | 0230-area.js |
| areaG | 16622 | 1 | — | 0230-area.js |
| areaTyped | 16626 | 1 | — | 0230-area.js |
| areaPairChanged | 16627 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16699 | 16 | — | 0230-area.js |
| findCrossings | 16719 | 44 | — | 0230-area.js |
| crossingsOver | 16766 | 12 | — | 0230-area.js |
| niceNumber | 16780 | 14 | — | 0230-area.js |
| short | 16794 | 1 | — | 0230-area.js |
| splitRoots | 16796 | 8 | — | 0230-area.js |
| computeArea | 16807 | 12 | — | 0230-area.js |
| areaNotDrawn | 16820 | 10 | — | 0230-area.js |
| areaKey | 16831 | 4 | — | 0230-area.js |
| showAreaMode | 16835 | 7 | — | 0230-area.js |
| setAreaMode | 16842 | 11 | — | 0230-area.js |
| revealArea | 16854 | 9 | — | 0230-area.js |
| computeAreaOnly | 16864 | 95 | — | 0230-area.js |
| seriesY | 16961 | 11 | — | 0230-area.js |
| drawArea | 16972 | 88 | — | 0230-area.js |
| fmtK | 17061 | 5 | — | 0230-area.js |
| revState | 17067 | 4 | — | 0230-area.js |
| revUndoable | 17071 | 12 | — | 0230-area.js |
| revRestore | 17083 | 7 | — | 0230-area.js |
| revOpen | 17091 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17110 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17111 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17113 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17118 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17130 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17133 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17146 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17161 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17210 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17217 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17224 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17235 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17258 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17279 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17293 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17303 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17307 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17362 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17364 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17510 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17537 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17628 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17774 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17806 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17819 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17835 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17836 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17838 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17850 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17863 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17870 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17874 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17885 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18091 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18108 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18274 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18292 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18295 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18319 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18339 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18346 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18371 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18384 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18450 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18563 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18598 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18611 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18641 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18663 | 1 | — | 0260-volume.js |
| shapeTo3d | 18665 | 7 | — | 0260-volume.js |
| buildVolume3d | 18672 | 146 | — | 0260-volume.js |
| volumeAuto | 18820 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18832 | 7 | — | 0260-volume.js |
| drawSphere | 18841 | 26 | — | 0260-volume.js |
| clearVolume | 18868 | 8 | — | 0260-volume.js |
| setVolumeShade | 18878 | 15 | — | 0260-volume.js |
| solidNow | 18901 | 7 | — | 0260-volume.js |
| showSolidValues | 18908 | 17 | — | 0260-volume.js |
| solidRefresh | 18926 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18931 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18938 | 30 | — | 0260-volume.js |
| volumeSetup | 18969 | 10 | — | 0260-volume.js |
| realRegion | 18989 | 10 | — | 0260-volume.js |
| findRealRegion | 18999 | 58 | — | 0260-volume.js |
| signChanges | 19058 | 9 | — | 0260-volume.js |
| polar | 19067 | 1 | — | 0260-volume.js |
| regionExpr | 19070 | 6 | — | 0260-volume.js |
| regionNumeric | 19078 | 10 | — | 0260-volume.js |
| regionDigits | 19089 | 1 | — | 0260-volume.js |
| regionExact | 19095 | 1 | — | 0260-volume.js |
| regionIntegral | 19098 | 8 | — | 0260-volume.js |
| aboutValue | 19107 | 1 | — | 0260-volume.js |
| computeVolume | 19110 | 32 | — | 0260-volume.js |
| encOffer | 19145 | 9 | — | 0260-volume.js |
| computeSurface | 19156 | 71 | — | 0260-volume.js |
| encD | 19250 | 1 | — | 0260-volume.js |
| encGrid | 19252 | 5 | — | 0260-volume.js |
| encParts | 19258 | 22 | — | 0260-volume.js |
| encEdge | 19282 | 14 | — | 0260-volume.js |
| nearSimples | 19297 | 12 | — | 0260-volume.js |
| nearSimple | 19309 | 1 | — | 0260-volume.js |
| shiftSq | 19311 | 1 | — | 0260-volume.js |
| encValues | 19313 | 1 | — | 0260-volume.js |
| encRound | 19315 | 39 | — | 0260-volume.js |
| encRect | 19356 | 33 | — | 0260-volume.js |
| encSum | 19391 | 28 | — | 0260-volume.js |
| encNumeric | 19421 | 6 | — | 0260-volume.js |
| encText | 19428 | 12 | — | 0260-volume.js |
| encExpr | 19442 | 13 | — | 0260-volume.js |
| encIntegral | 19457 | 20 | — | 0260-volume.js |
| encRegion | 19480 | 34 | — | 0260-volume.js |
| computeEnclosed | 19515 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19605 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19606 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19619 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19631 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19652 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19654 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19754 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19827 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19844 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19844 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19846 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19854 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19869 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19877 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19883 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19918 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19928 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19940 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20024 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20030 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20039 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20118 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20120 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20129 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20154 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20185 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20251 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20271 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20284 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20295 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20296 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20302 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20360 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20361 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20361 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20362 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20363 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20364 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20365 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20402 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20416 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20417 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20423 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20447 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20456 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20491 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20498 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20501 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20508 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20526 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20533 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20561 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20568 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20573 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20574 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20764 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20777 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20827 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20835 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20851 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20885 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20903 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20904 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20911 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20917 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20929 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20934 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20949 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20968 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20989 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21039 | 10 | — | 0290-3d-plot-1.js |
| labText | 21050 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21053 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21054 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21065 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21080 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21085 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21104 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21119 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21148 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21150 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21152 | 1 | — | 0290-3d-plot-1.js |
| digits | 21154 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21164 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21168 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21175 | 29 | — | 0290-3d-plot-1.js |
| digText | 21205 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21214 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21216 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21218 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21222 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21234 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21314 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21323 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21339 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21346 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21519 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21546 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21575 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21596 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21608 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21621 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21634 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21692 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21695 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21724 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21802 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21833 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21874 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21919 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21926 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21932 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21941 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21946 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21952 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21953 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21954 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21958 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21959 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21960 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21968 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22020 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22044 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22101 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22131 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22164 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22188 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22195 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22254 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22261 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22472 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22491 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22534 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22537 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22538 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22540 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22544 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22550 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22665 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22714 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22734 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22869 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22882 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22939 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23060 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23225 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23268 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23469 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23490 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23492 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23503 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23522 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23553 | 1 | — | 0310-3d-plot-3.js |
| pp | 23555 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23558 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23565 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23575 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23582 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23620 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23660 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23668 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23675 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23705 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23707 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23714 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23731 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23745 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23820 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23935 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24005 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24034 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24087 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24112 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24171 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24183 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24435 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24439 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25226 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25239 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25260 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25291 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25511 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25512 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25514 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25523 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25524 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25526 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25529 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25530 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25536 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25547 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25548 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25561 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25594 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25608 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25628 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25651 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25675 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25695 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25712 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25717 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25723 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25737 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25738 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25755 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25781 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25792 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25816 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25829 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25856 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26399 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26405 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26407 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26426 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26484 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26488 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26494 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26502 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26514 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26719 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26781 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26784 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26787 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26788 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26789 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26815 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26822 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26834 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26843 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26863 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26886 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26892 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26896 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26915 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26953 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26997 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27031 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27033 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27034 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27040 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27042 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27054 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27067 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27079 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27090 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27109 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27122 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27144 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27151 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27163 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27168 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27213 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27241 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27256 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27304 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27527 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27552 | 14 | — | 0380-user-definitions.js |
| noteNames | 27567 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27586 | 8 | — | 0380-user-definitions.js |
| noArgument | 27595 | 1 | — | 0380-user-definitions.js |
| savedForm | 27597 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27602 | 30 | — | 0380-user-definitions.js |
| renameDef | 27636 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27647 | 5 | — | 0380-user-definitions.js |
| defsNow | 27653 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27659 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27675 | 1 | — | 0380-user-definitions.js |
| openDefs | 27676 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27831 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27839 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27858 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27886 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27896 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27897 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27906 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27917 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27927 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27971 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27992 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28004 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28017 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28030 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28031 | 28 | — | 0400-history-search-selection.js |
| selKey | 28064 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28065 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28089 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28114 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28122 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28151 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28159 | 12 | — | 0400-history-search-selection.js |
| selMore | 28171 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28244 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28249 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28261 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28262 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28278 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28287 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28317 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28331 | 7 | — | 0410-memory-keys.js |
| showMemory | 28338 | 10 | — | 0410-memory-keys.js |
| memOp | 28354 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28373 | 1 | — | 0410-memory-keys.js |
| memRecall | 28382 | 3 | — | 0410-memory-keys.js |
| memAdd | 28387 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28457 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28463 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28480 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28485 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28502 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28512 | 5 | — | 0420-what-is-new.js |
| CARDS | 28519 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28527 | 5 | — | 0420-what-is-new.js |
| closeNews | 28534 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28535 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28579 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28602 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28603 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28606 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28617 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28619 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28648 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28658 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28663 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28672 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28722 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28724 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28740 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28750 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28760 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28768 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28770 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28788 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28810 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28828 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28837 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28854 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28857 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28863 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28872 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28882 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28893 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28918 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28922 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28929 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28950 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28951 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28965 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28971 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28977 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28992 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29096 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29103 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29131 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29137 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29146 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29153 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29160 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29162 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29168 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29173 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29178 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29179 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29180 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29189 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29194 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29205 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29212 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29236 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29239 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29256 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29287 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29294 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29297 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29300 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29304 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29315 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29334 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29556 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29574 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29576 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29584 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29588 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29595 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29604 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29611 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29618 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29646 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29647 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29651 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29663 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29677 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29739 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29772 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29859 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29872 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29909 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29911 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29913 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29916 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29923 | 1 | — | 0440-everyday-calculations.js |
| grown | 29926 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29928 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30007 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30009 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30048 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30055 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30057 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30058 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30060 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30060 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30062 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30064 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30067 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30071 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30071 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30073 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30074 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30075 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30077 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30079 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30092 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30096 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30097 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30101 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30160 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30170 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30180 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30278 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30352 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30401 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30478 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30522 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30532 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30592 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30599 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30601 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30621 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30622 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30623 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30625 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30628 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30629 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30675 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30690 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30694 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30700 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30706 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30753 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30769 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30771 | 5 | — | 0460-statistics-1.js |
| statNum | 30777 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30792 | 5 | — | 0460-statistics-1.js |
| statVal | 30801 | 4 | — | 0460-statistics-1.js |
| statPlain | 30813 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30824 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30836 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30848 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30861 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30868 | 4 | — | 0460-statistics-1.js |
| statMedian | 30878 | 1 | — | 0460-statistics-1.js |
| statSum | 30882 | 5 | — | 0460-statistics-1.js |
| statOne | 30888 | 17 | — | 0460-statistics-1.js |
| allSame | 30908 | 1 | — | 0460-statistics-1.js |
| statLine | 30911 | 17 | — | 0460-statistics-1.js |
| statR2 | 30930 | 10 | — | 0460-statistics-1.js |
| statModels | 30941 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31058 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31072 | 1 | — | 0460-statistics-1.js |
| notePut | 31073 | 1 | — | 0460-statistics-1.js |
| noteSum | 31074 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31075 | 21 | — | 0460-statistics-1.js |
| slipKey | 31124 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31126 | 155 | — | 0460-statistics-1.js |
| importDecode | 31296 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31314 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31335 | 7 | — | 0460-statistics-1.js |
| importParse | 31343 | 33 | — | 0460-statistics-1.js |
| importFailText | 31376 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31387 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31402 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31478 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31502 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31508 | 2 | — | 0460-statistics-1.js |
| noteWord | 31512 | 1 | — | 0460-statistics-1.js |
| noteUses | 31514 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31528 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32222 | 9 | — | 0470-statistics-2.js |
| DISTS | 32232 | 7 | — | 0470-statistics-2.js |
| distCheck | 32241 | 7 | — | 0470-statistics-2.js |
| distPdf | 32249 | 14 | — | 0470-statistics-2.js |
| distMoments | 32284 | 7 | — | 0470-statistics-2.js |
| distRange | 32291 | 8 | — | 0470-statistics-2.js |
| distExpr | 32305 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32322 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32365 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32393 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32409 | 8 | — | 0470-statistics-2.js |
| tickNum | 32417 | 1 | — | 0470-statistics-2.js |
| binStep | 32421 | 10 | — | 0470-statistics-2.js |
| statPoly | 32432 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32453 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32455 | 1 | — | 0470-statistics-2.js |
| statsNow | 32461 | 1 | — | 0470-statistics-2.js |
| statsWith | 32468 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32480 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32503 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32517 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33267 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33271 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33272 | 1 | — | 0470-statistics-2.js |
| unitKind | 33283 | 1 | — | 0470-statistics-2.js |
| convUnits | 33286 | 1 | — | 0470-statistics-2.js |
| unitShort | 33288 | 1 | — | 0470-statistics-2.js |
| unitName | 33290 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33292 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33293 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33295 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33297 | 4 | — | 0470-statistics-2.js |
| plainText | 33307 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33309 | 6 | — | 0470-statistics-2.js |
| currencySign | 33316 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33321 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33323 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33326 | 1 | — | 0470-statistics-2.js |
| unitParts | 33328 | 12 | — | 0470-statistics-2.js |
| unitFind | 33341 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33355 | 33 | — | 0470-statistics-2.js |
| openConverter | 33390 | 5 | — | 0470-statistics-2.js |
| convertPane | 33402 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33409 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33862 | 1 | — | 0480-tools-1.js |
| toolMatches | 33863 | 6 | — | 0480-tools-1.js |
| toolTexts | 33874 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33887 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33896 | 4 | — | 0480-tools-1.js |
| toolMoment | 33905 | 1 | — | 0480-tools-1.js |
| toolCopy | 33906 | 1 | — | 0480-tools-1.js |
| toolKeep | 33907 | 1 | — | 0480-tools-1.js |
| toolMemo | 33909 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33910 | 1 | — | 0480-tools-1.js |
| itApi | 33911 | 8 | — | 0480-tools-1.js |
| loadCAD | 33920 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33926 | 4 | — | 0480-tools-1.js |
| cadApi | 33930 | 12 | — | 0480-tools-1.js |
| openCAD | 33942 | 4 | — | 0480-tools-1.js |
| pickCad | 33948 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33973 | 8 | — | 0480-tools-1.js |
| cadArrived | 33981 | 26 | — | 0480-tools-1.js |
| loadAR | 34008 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34011 | 4 | — | 0480-tools-1.js |
| arApi | 34017 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34024 | 3 | — | 0480-tools-1.js |
| loadTech | 34030 | 4 | — | 0480-tools-1.js |
| jsonOf | 34034 | 1 | — | 0480-tools-1.js |
| techApi | 34035 | 23 | — | 0480-tools-1.js |
| openTech | 34058 | 3 | — | 0480-tools-1.js |
| openToolLine | 34062 | 1 | — | 0480-tools-1.js |
| itKindOf | 34067 | 15 | — | 0480-tools-1.js |
| itWork | 34082 | 4 | — | 0480-tools-1.js |
| itPreview | 34087 | 8 | — | 0480-tools-1.js |
| itCommit | 34096 | 11 | — | 0480-tools-1.js |
| updateItBand | 34110 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34126 | 3 | — | 0480-tools-1.js |
| useTool | 34129 | 11 | — | 0480-tools-1.js |
| toolRow | 34140 | 5 | — | 0480-tools-1.js |
| openTools | 34145 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34211 | 2 | — | 0480-tools-1.js |
| PV | 34214 | 23 | — | 0480-tools-1.js |
| PHYS | 34239 | 146 | — | 0480-tools-1.js |
| sigDigits | 34386 | 8 | — | 0480-tools-1.js |
| sigRound | 34398 | 16 | — | 0480-tools-1.js |
| unitShow | 34415 | 1 | — | 0480-tools-1.js |
| supNum | 34416 | 1 | — | 0480-tools-1.js |
| unitDim | 34419 | 8 | — | 0480-tools-1.js |
| closedExpr | 34430 | 1 | — | 0480-tools-1.js |
| physValue | 34431 | 16 | — | 0480-tools-1.js |
| physParse | 34448 | 6 | — | 0480-tools-1.js |
| physAsk | 34467 | 1 | — | 0480-tools-1.js |
| physGate | 34469 | 21 | — | 0480-tools-1.js |
| physSolve | 34490 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34542 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34739 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34740 | 1 | — | 0480-tools-1.js |
| prRng | 34743 | 5 | — | 0480-tools-1.js |
| prGcd | 34748 | 1 | — | 0480-tools-1.js |
| prQ | 34749 | 1 | — | 0480-tools-1.js |
| prQtext | 34750 | 1 | — | 0480-tools-1.js |
| prPoly | 34753 | 9 | — | 0480-tools-1.js |
| prMake | 34763 | 75 | — | 0480-tools-1.js |
| prSteps | 34839 | 1 | — | 0480-tools-1.js |
| prAsk | 34840 | 6 | — | 0480-tools-1.js |
| prAnswer | 34847 | 8 | — | 0480-tools-1.js |
| prParts | 34856 | 7 | — | 0480-tools-1.js |
| prJudge | 34864 | 23 | — | 0480-tools-1.js |
| prHint | 34888 | 11 | — | 0480-tools-1.js |
| prRedo | 34899 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34900 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34901 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34905 | 2 | — | 0480-tools-1.js |
| prIsIT | 34907 | 1 | — | 0480-tools-1.js |
| prSub | 34908 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34909 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34910 | 76 | — | 0480-tools-1.js |
| prAskIT | 34986 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35012 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35024 | 18 | — | 0480-tools-1.js |
| prHintIT | 35043 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35071 | 32 | — | 0480-tools-1.js |
| itGoName | 35219 | 6 | — | 0490-tools-2.js |
| itGo | 35225 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35230 | 23 | — | 0490-tools-2.js |
| openITIndex | 35253 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35267 | 13 | — | 0490-tools-2.js |
| prPrint | 35280 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35290 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35400 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35484 | 1 | — | 0490-tools-2.js |
| cardOf | 35493 | 1 | — | 0490-tools-2.js |
| levelName | 35494 | 1 | — | 0490-tools-2.js |
| openLearn | 35495 | 30 | — | 0490-tools-2.js |
| cardGraph | 35526 | 37 | — | 0490-tools-2.js |
| cardExample | 35567 | 18 | — | 0490-tools-2.js |
| cardSection | 35585 | 1 | — | 0490-tools-2.js |
| symLearned | 35602 | 1 | — | 0490-tools-2.js |
| symDictInto | 35603 | 25 | — | 0490-tools-2.js |
| symExample | 35632 | 7 | — | 0490-tools-2.js |
| symSlider | 35640 | 28 | — | 0490-tools-2.js |
| openSymCard | 35669 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35696 | 33 | — | 0490-tools-2.js |
| openCard | 35730 | 34 | — | 0490-tools-2.js |
| autoArgs | 35765 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35766 | 27 | — | 0490-tools-2.js |
| keyWhere | 35797 | 8 | — | 0490-tools-2.js |
| howShown | 35805 | 1 | — | 0490-tools-2.js |
| howGo | 35806 | 1 | — | 0490-tools-2.js |
| howRow | 35807 | 9 | — | 0490-tools-2.js |
| cardForLine | 35817 | 24 | — | 0490-tools-2.js |
| cardKeys | 35842 | 1 | — | 0490-tools-2.js |
| cardHow | 35847 | 7 | — | 0490-tools-2.js |
| lsE | 35855 | 1 | — | 0490-tools-2.js |
| lsS | 35856 | 1 | — | 0490-tools-2.js |
| ownText | 35858 | 1 | — | 0490-tools-2.js |
| lessonFill | 35869 | 10 | — | 0490-tools-2.js |
| prHow | 35881 | 1 | — | 0490-tools-2.js |
| unitSheet | 35884 | 10 | — | 0490-tools-2.js |
| newestLine | 35897 | 1 | — | 0490-tools-2.js |
| openToolId | 35898 | 1 | — | 0490-tools-2.js |
| open3dTry | 35899 | 7 | — | 0490-tools-2.js |
| needLine | 35906 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35907 | 36 | — | 0490-tools-2.js |
| openAppCard | 35943 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35962 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35967 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35975 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35987 | 8 | — | 0500-lists.js |
| openLists | 35995 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36019 | 2 | — | 0510-result-actions.js |
| copyActs | 36021 | 1 | — | 0510-result-actions.js |
| valueSheet | 36022 | 6 | — | 0510-result-actions.js |
| resultSheet | 36036 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36049 | 7 | — | 0510-result-actions.js |
| keepResult | 36064 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36242 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36450 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36493 | 1 | — | 0520-settings.js |
| updateChips | 36494 | 12 | — | 0520-settings.js |
| fitBar | 36514 | 6 | — | 0520-settings.js |
| fitEntry | 36539 | 27 | — | 0520-settings.js |
| fieldInSight | 36568 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36578 | 10 | — | 0520-settings.js |
| precisionOther | 36589 | 6 | — | 0520-settings.js |
| cycle | 36595 | 7 | — | 0520-settings.js |
| quickNow | 36606 | 1 | — | 0520-settings.js |
| quickSheet | 36607 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36629 | 6 | — | 0520-settings.js |
| saveSettings | 36640 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36658 | 5 | — | 0530-about.js |
| shareApp | 36664 | 6 | — | 0530-about.js |
| sendFeedback | 36672 | 9 | — | 0530-about.js |
| openAbout | 36681 | 51 | — | 0530-about.js |
| loadLicenses | 36733 | 10 | — | 0530-about.js |
| openLicenses | 36743 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36772 | 1 | — | 0540-pro.js |
| proPrompt | 36778 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36815 | 5 | — | 0540-pro.js |
| openTerms | 36823 | 1 | — | 0540-pro.js |
| cautionLine | 36829 | 4 | — | 0540-pro.js |
| joinSentences | 36834 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36839 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36851 | 1 | — | 0540-pro.js |
| PRO_LINE | 36853 | 24 | — | 0540-pro.js |
| PRO_INFO | 36878 | 32 | — | 0540-pro.js |
| proFeatures | 36914 | 7 | — | 0540-pro.js |
| proIco | 36944 | 6 | — | 0540-pro.js |
| freeFeatures | 36951 | 6 | — | 0540-pro.js |
| openPro | 36957 | 7 | — | 0540-pro.js |
| proStrip | 36968 | 18 | — | 0540-pro.js |
| fillPro | 36986 | 78 | — | 0540-pro.js |
| buyPro | 37064 | 4 | — | 0540-pro.js |
| restorePro | 37068 | 5 | — | 0540-pro.js |
| proChanged | 37074 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37090 | 30 | — | 0550-export.js |
| plainNumber | 37125 | 4 | — | 0550-export.js |
| clearHistImport | 37137 | 4 | histImport | 0550-export.js |
| importHistory | 37141 | 6 | histImport | 0550-export.js |
| csvContext | 37162 | 6 | — | 0550-export.js |
| readContext | 37168 | 13 | — | 0550-export.js |
| mapSnapshot | 37181 | 1 | — | 0550-export.js |
| fitFormOk | 37186 | 1 | — | 0550-export.js |
| histArith | 37187 | 1 | — | 0550-export.js |
| histValueOk | 37188 | 1 | — | 0550-export.js |
| saysExact | 37191 | 1 | — | 0550-export.js |
| keptValueOk | 37192 | 1 | — | 0550-export.js |
| histDec | 37200 | 1 | — | 0550-export.js |
| histKindCell | 37208 | 1 | — | 0550-export.js |
| histValueCell | 37216 | 1 | — | 0550-export.js |
| histSolFits | 37219 | 9 | — | 0550-export.js |
| histValueFits | 37231 | 21 | — | 0550-export.js |
| histToolFromFile | 37256 | 15 | — | 0550-export.js |
| exprForm | 37275 | 1 | — | 0550-export.js |
| histKeyExpr | 37276 | 1 | — | 0550-export.js |
| histFromComma | 37278 | 7 | — | 0550-export.js |
| histFromFile | 37289 | 6 | — | 0550-export.js |
| histExprFromFile | 37298 | 4 | — | 0550-export.js |
| histMinute | 37304 | 1 | — | 0550-export.js |
| histFileSame | 37317 | 23 | — | 0550-export.js |
| histAnswerKey | 37343 | 6 | — | 0550-export.js |
| histSameLine | 37352 | 2 | — | 0550-export.js |
| renumberRead | 37358 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37373 | 6 | — | 0550-export.js |
| parseHistoryFile | 37380 | 94 | — | 0550-export.js |
| histCsvKey | 37499 | 1 | — | 0550-export.js |
| readHistoryFile | 37508 | 85 | histPinned | 0550-export.js |
| historyFileText | 37597 | 1 | — | 0550-export.js |
| exportHistory | 37600 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37631 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37636 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37644 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37654 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37660 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37669 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37687 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37717 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37740 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37747 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37784 | 7 | — | 0570-back-pause.js |
| resetKeys | 37795 | 5 | — | 0570-back-pause.js |
| resetSheet | 37800 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37825 | 12 | — | 0570-back-pause.js |
| undoReady | 37839 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37843 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37845 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37848 | 7 | — | 0570-back-pause.js |
| resetAll | 37855 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37885 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37894 | 23 | — | 0570-back-pause.js |
| defsOf | 37917 | 1 | — | 0570-back-pause.js |
| namesGone | 37919 | 10 | — | 0570-back-pause.js |
| putBackLater | 37932 | 7 | — | 0570-back-pause.js |
| lostSheet | 37941 | 10 | — | 0570-back-pause.js |
| resetUndo | 37951 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38012 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38021 | 4 | — | 0570-back-pause.js |
| plainObj | 38025 | 1 | — | 0570-back-pause.js |
| keptInner | 38027 | 1 | — | 0570-back-pause.js |
| nameOk | 38029 | 1 | — | 0570-back-pause.js |
| textOk | 38030 | 1 | — | 0570-back-pause.js |
| defVarOk | 38031 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38032 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38035 | 2 | — | 0570-back-pause.js |
| backupValue | 38038 | 57 | — | 0570-back-pause.js |
| backupCheck | 38098 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38147 | 4 | — | 0570-back-pause.js |
| utf8Size | 38172 | 10 | — | 0570-back-pause.js |
| megabytes | 38182 | 1 | — | 0570-back-pause.js |
| groupedInt | 38183 | 1 | — | 0570-back-pause.js |
| backupOver | 38185 | 35 | — | 0570-back-pause.js |
| backupData | 38221 | 24 | — | 0570-back-pause.js |
| backupExport | 38245 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38282 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38296 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38314 | 13 | — | 0570-back-pause.js |
| backupArrived | 38328 | 7 | — | 0570-back-pause.js |
| backupSheet | 38336 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38366 | 1 | — | 0570-back-pause.js |
| defineEach | 38368 | 13 | — | 0570-back-pause.js |
| backupApply | 38381 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38432 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38433 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38466 | 3 | — | 0580-boot.js |
| activeSkin | 38469 | 1 | — | 0580-boot.js |
| skinFace | 38471 | 6 | — | 0580-boot.js |
| openSettingAt | 38478 | 8 | — | 0580-boot.js |
| openThemes | 38487 | 5 | — | 0580-boot.js |
| closeSkinTip | 38497 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38498 | 21 | skinTip | 0580-boot.js |
| tellBars | 38522 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38532 | 7 | — | 0580-boot.js |
| addKeyHint | 38540 | 4 | — | 0580-boot.js |
| syncKeyHints | 38544 | 6 | — | 0580-boot.js |
| fitKeyHints | 38552 | 13 | — | 0580-boot.js |
| applyTheme | 38566 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38597 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38622 | 19 | — | 0580-boot.js |
| chooseLanguage | 38644 | 5 | — | 0580-boot.js |
| langAutoLabel | 38650 | 5 | — | 0580-boot.js |
| langAutoNote | 38655 | 1 | — | 0580-boot.js |
| setLanguage | 38656 | 25 | — | 0580-boot.js |
| boot | 38705 | 29 | — | 0580-boot.js |
| startupMark | 38739 | 8 | — | 0580-boot.js |
| startEngine | 38747 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
